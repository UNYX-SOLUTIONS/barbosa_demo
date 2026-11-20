import { Prisma } from "@prisma/client";
import { prisma } from "../../config/prisma.js";
import { AppError } from "../../middleware/errorHandler.js";
import type { CompraProductoInput } from "@unyx/shared-schemas";
import type {
  CompraQuery,
  CreateCompraInput,
  UpdateCompraInput,
} from "./compras.validation.js";

const COMPRA_INCLUDE = {
  productos: { orderBy: { orden: "asc" as const } },
} as const;

export type CompraWithProducts = Prisma.CompraGetPayload<{
  include: { productos: true };
}>;

export function formatCompraCode(sequence: number): string {
  return `COMP-${String(sequence).padStart(5, "0")}`;
}

function toCompraDate(fecha: string): Date {
  return new Date(`${fecha}T12:00:00`);
}

function cleanText(value: string | null | undefined): string | null {
  if (value === null || value === undefined) return null;
  const trimmed = value.trim();
  return trimmed.length ? trimmed : null;
}

async function nextCompraSequence(tx: Prisma.TransactionClient): Promise<number> {
  const rows = await tx.$queryRaw<Array<{ value: number }>>`
    INSERT INTO "Sequence" ("key", "value", "updatedAt")
    VALUES ('compra', 1, now())
    ON CONFLICT ("key") DO UPDATE
    SET "value" = "Sequence"."value" + 1, "updatedAt" = now()
    RETURNING "value"
  `;
  return rows[0]?.value ?? 0;
}

function mapProductos(
  productos: CompraProductoInput[]
): Prisma.CompraProductoCreateWithoutCompraInput[] {
  return productos.map((producto, index) => ({
    nombre: producto.nombre.trim(),
    cantidad: producto.cantidad,
    unidad: producto.unidad?.trim() || "unidad",
    precioUnitario: producto.precioUnitario ?? null,
    orden: index,
  }));
}

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "P2002"
  );
}

async function findByWhatsappMessageId(messageId: string) {
  return prisma.compra.findUnique({
    where: { whatsappMessageId: messageId },
    include: COMPRA_INCLUDE,
  });
}

export async function listCompras(query: CompraQuery) {
  const { page, pageSize, search, desde, hasta, proveedor, origen, estado } = query;

  const where: Prisma.CompraWhereInput = { deletedAt: null };

  if (search) {
    where.OR = [
      { codigo: { contains: search, mode: "insensitive" } },
      { proveedor: { contains: search, mode: "insensitive" } },
      { responsable: { contains: search, mode: "insensitive" } },
      { productos: { some: { nombre: { contains: search, mode: "insensitive" } } } },
    ];
  }

  if (desde || hasta) {
    where.fecha = {
      ...(desde ? { gte: new Date(`${desde}T00:00:00`) } : {}),
      ...(hasta ? { lte: new Date(`${hasta}T23:59:59.999`) } : {}),
    };
  }

  if (proveedor) where.proveedor = { contains: proveedor, mode: "insensitive" };
  if (origen) where.origen = origen;
  if (estado) where.estado = estado;

  const [data, total] = await Promise.all([
    prisma.compra.findMany({
      where,
      include: COMPRA_INCLUDE,
      orderBy: [{ fecha: "desc" }, { createdAt: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.compra.count({ where }),
  ]);

  return {
    data,
    meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
  };
}

export async function findCompra(identifier: string): Promise<CompraWithProducts> {
  const compra = await prisma.compra.findFirst({
    where: {
      deletedAt: null,
      OR: [{ id: identifier }, { codigo: identifier }],
    },
    include: COMPRA_INCLUDE,
  });

  if (!compra) throw new AppError(404, "COMPRA_NOT_FOUND", "La compra no existe");
  return compra;
}

export async function createCompra(
  input: CreateCompraInput,
  userId: string,
  userName: string
): Promise<CompraWithProducts> {
  if (input.whatsappMessageId) {
    const existing = await findByWhatsappMessageId(input.whatsappMessageId);
    if (existing) return existing;
  }

  const requestedCode = input.codigo?.trim();

  try {
    return await prisma.$transaction(async (tx) => {
      let codigo = requestedCode;

      if (codigo) {
        const existing = await tx.compra.findUnique({
          where: { codigo },
          select: { id: true },
        });
        if (existing) {
          throw new AppError(409, "CONFLICT", "Ya existe una compra con ese código");
        }
      } else {
        for (let attempt = 0; attempt < 5; attempt += 1) {
          const sequence = await nextCompraSequence(tx);
          const candidate = formatCompraCode(sequence);
          const existing = await tx.compra.findUnique({
            where: { codigo: candidate },
            select: { id: true },
          });
          if (!existing) {
            codigo = candidate;
            break;
          }
        }
        if (!codigo) {
          throw new AppError(
            409,
            "CONFLICT",
            "No fue posible generar un código único para la compra"
          );
        }
      }

      return tx.compra.create({
        data: {
          codigo,
          fecha: toCompraDate(input.fecha),
          origen: input.origen,
          responsable:
            cleanText(input.responsable) ?? (input.origen === "manual" ? userName : null),
          proveedor: cleanText(input.proveedor),
          estado: input.estado,
          whatsappMessageId: cleanText(input.whatsappMessageId),
          createdById: userId,
          productos: { create: mapProductos(input.productos) },
        },
        include: COMPRA_INCLUDE,
      });
    });
  } catch (error) {
    if (input.whatsappMessageId && isUniqueViolation(error)) {
      const existing = await findByWhatsappMessageId(input.whatsappMessageId);
      if (existing) return existing;
    }
    throw error;
  }
}

export async function updateCompra(
  identifier: string,
  input: UpdateCompraInput
): Promise<CompraWithProducts> {
  const existing = await findCompra(identifier);

  const data: Prisma.CompraUpdateInput = {};

  if (input.fecha !== undefined) data.fecha = toCompraDate(input.fecha);
  if (input.origen !== undefined) data.origen = input.origen;
  if (input.responsable !== undefined) data.responsable = cleanText(input.responsable);
  if (input.proveedor !== undefined) data.proveedor = cleanText(input.proveedor);
  if (input.estado !== undefined) data.estado = input.estado;
  if (input.whatsappMessageId !== undefined) {
    data.whatsappMessageId = cleanText(input.whatsappMessageId);
  }

  return prisma.$transaction(async (tx) => {
    if (input.productos) {
      await tx.compraProducto.deleteMany({ where: { compraId: existing.id } });
    }

    return tx.compra.update({
      where: { id: existing.id },
      data: {
        ...data,
        ...(input.productos ? { productos: { create: mapProductos(input.productos) } } : {}),
      },
      include: COMPRA_INCLUDE,
    });
  });
}

export async function deleteCompra(identifier: string) {
  const existing = await findCompra(identifier);

  await prisma.compra.update({
    where: { id: existing.id },
    data: { deletedAt: new Date() },
  });

  return { id: existing.id, codigo: existing.codigo };
}

export async function getComprasStats() {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const todayEnd = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    23,
    59,
    59,
    999
  );

  const [totalCompras, productosRegistrados, comprasHoy, ultimaCompra] =
    await Promise.all([
      prisma.compra.count({ where: { deletedAt: null } }),
      prisma.compraProducto.count({ where: { compra: { deletedAt: null } } }),
      prisma.compra.count({
        where: { deletedAt: null, fecha: { gte: todayStart, lte: todayEnd } },
      }),
      prisma.compra.findFirst({
        where: { deletedAt: null },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          codigo: true,
          fecha: true,
          origen: true,
          responsable: true,
          proveedor: true,
          estado: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
    ]);

  return { totalCompras, productosRegistrados, comprasHoy, ultimaCompra };
}
