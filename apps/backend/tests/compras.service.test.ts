import { beforeEach, describe, expect, it, vi } from "vitest";

const prismaMock = vi.hoisted(() => {
  const mock = {
    compra: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      count: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    },
    compraProducto: {
      deleteMany: vi.fn(),
      count: vi.fn(),
    },
    $queryRaw: vi.fn(),
    $transaction: vi.fn(async (callback: (tx: unknown) => Promise<unknown>) => callback(mock)),
  };
  return mock;
});

vi.mock("../src/config/prisma.js", () => ({
  prisma: prismaMock,
}));

import {
  createCompra,
  deleteCompra,
  formatCompraCode,
  getComprasStats,
  updateCompra,
} from "../src/modules/compras/compras.service.js";

const baseInput = {
  fecha: "2026-11-18",
  origen: "manual" as const,
  responsable: "Administrador Barbosa",
  estado: "registrada",
  productos: [{ nombre: "Atún", cantidad: 3, unidad: "unidad", precioUnitario: null }],
};

const createdCompra = {
  id: "compra-1",
  codigo: "COMP-00007",
  fecha: new Date("2026-11-18T12:00:00"),
  origen: "manual",
  responsable: "Administrador Barbosa",
  proveedor: null,
  estado: "registrada",
  whatsappMessageId: null,
  productos: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe("formatCompraCode", () => {
  it("genera códigos COMP con cinco dígitos", () => {
    expect(formatCompraCode(1)).toBe("COMP-00001");
    expect(formatCompraCode(1234)).toBe("COMP-01234");
  });
});

describe("createCompra", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    prismaMock.$queryRaw.mockResolvedValue([{ value: 7 }]);
    prismaMock.compra.findUnique.mockResolvedValue(null);
    prismaMock.compra.create.mockResolvedValue(createdCompra);
  });

  it("genera el código con la secuencia de PostgreSQL", async () => {
    const result = await createCompra(baseInput as never, "user-1", "Administrador Barbosa");

    expect(prismaMock.$queryRaw).toHaveBeenCalled();
    expect(prismaMock.compra.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          codigo: "COMP-00007",
          createdById: "user-1",
        }),
      })
    );
    expect(result.codigo).toBe("COMP-00007");
  });

  it("respeta un código enviado por n8n", async () => {
    const result = await createCompra(
      { ...baseInput, codigo: "COMP-WA-001", origen: "whatsapp" } as never,
      "user-1",
      "Administrador Barbosa"
    );

    expect(prismaMock.$queryRaw).not.toHaveBeenCalled();
    expect(prismaMock.compra.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ codigo: "COMP-WA-001", origen: "whatsapp" }),
      })
    );
    expect(result.codigo).toBe("COMP-00007");
  });

  it("es idempotente con whatsappMessageId repetido", async () => {
    prismaMock.compra.findUnique.mockResolvedValue(createdCompra);

    const result = await createCompra(
      { ...baseInput, origen: "whatsapp", whatsappMessageId: "wamid-123" } as never,
      "user-1",
      "Administrador Barbosa"
    );

    expect(result).toBe(createdCompra);
    expect(prismaMock.$transaction).not.toHaveBeenCalled();
  });

  it("rechaza códigos duplicados", async () => {
    prismaMock.compra.findUnique.mockResolvedValue({ id: "otra-compra" });

    await expect(
      createCompra({ ...baseInput, codigo: "COMP-00001" } as never, "user-1", "Administrador")
    ).rejects.toMatchObject({ status: 409, code: "CONFLICT" });
  });
});

describe("updateCompra", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    prismaMock.compra.findFirst.mockResolvedValue(createdCompra);
    prismaMock.compra.update.mockResolvedValue({ ...createdCompra, estado: "recibida" });
    prismaMock.compraProducto.deleteMany.mockResolvedValue({ count: 1 });
  });

  it("reemplaza los productos cuando se envían", async () => {
    await updateCompra("compra-1", {
      estado: "recibida",
      productos: [{ nombre: "Café", cantidad: 2, unidad: "kg", precioUnitario: 3.5 }],
    } as never);

    expect(prismaMock.compraProducto.deleteMany).toHaveBeenCalledWith({
      where: { compraId: "compra-1" },
    });
    expect(prismaMock.compra.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: "compra-1" },
        data: expect.objectContaining({
          estado: "recibida",
          productos: { create: [expect.objectContaining({ nombre: "Café" })] },
        }),
      })
    );
  });

  it("no borra productos si no se envían", async () => {
    await updateCompra("compra-1", { estado: "recibida" } as never);

    expect(prismaMock.compraProducto.deleteMany).not.toHaveBeenCalled();
  });
});

describe("deleteCompra", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    prismaMock.compra.findFirst.mockResolvedValue(createdCompra);
    prismaMock.compra.update.mockResolvedValue(createdCompra);
  });

  it("hace borrado lógico", async () => {
    const result = await deleteCompra("COMP-00007");

    expect(prismaMock.compra.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: "compra-1" },
        data: { deletedAt: expect.any(Date) },
      })
    );
    expect(result).toEqual({ id: "compra-1", codigo: "COMP-00007" });
  });
});

describe("getComprasStats", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    prismaMock.compra.count.mockResolvedValueOnce(12).mockResolvedValueOnce(3);
    prismaMock.compraProducto.count.mockResolvedValue(30);
    prismaMock.compra.findFirst.mockResolvedValue({
      id: "compra-1",
      codigo: "COMP-00012",
      fecha: new Date(),
      createdAt: new Date(),
    });
  });

  it("agrega totales, líneas, compras de hoy y última compra", async () => {
    const result = await getComprasStats();

    expect(result.totalCompras).toBe(12);
    expect(result.productosRegistrados).toBe(30);
    expect(result.comprasHoy).toBe(3);
    expect(result.ultimaCompra?.codigo).toBe("COMP-00012");
  });
});
