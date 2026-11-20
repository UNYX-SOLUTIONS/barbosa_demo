import { z } from "zod";
import { compraInputSchema, compraOrigenEnum, compraProductoSchema } from "@unyx/shared-schemas";

const fechaSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Formato de fecha inválido (YYYY-MM-DD)");

export const createCompraSchema = compraInputSchema;

export const updateCompraSchema = z.object({
  fecha: fechaSchema.optional(),
  origen: compraOrigenEnum.optional(),
  responsable: z.string().trim().max(120).optional().nullable(),
  proveedor: z.string().trim().max(200).optional().nullable(),
  estado: z.string().trim().min(1).max(60).optional(),
  whatsappMessageId: z.string().trim().max(200).optional().nullable(),
  productos: z.array(compraProductoSchema).min(1).optional(),
});

export const compraQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(500).default(200),
  search: z.string().trim().optional(),
  desde: fechaSchema.optional(),
  hasta: fechaSchema.optional(),
  proveedor: z.string().trim().optional(),
  origen: compraOrigenEnum.optional(),
  estado: z.string().trim().optional(),
});

export type CreateCompraInput = z.infer<typeof createCompraSchema>;
export type UpdateCompraInput = z.infer<typeof updateCompraSchema>;
export type CompraQuery = z.infer<typeof compraQuerySchema>;
