import { type Request, type Response } from "express";
import * as comprasService from "./compras.service.js";
import {
  compraQuerySchema,
  createCompraSchema,
  updateCompraSchema,
} from "./compras.validation.js";

function getParam(req: Request, name: string): string {
  const value = req.params[name];
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export async function list(req: Request, res: Response) {
  const query = compraQuerySchema.parse(req.query);
  res.json(await comprasService.listCompras(query));
}

export async function getOne(req: Request, res: Response) {
  res.json(await comprasService.findCompra(getParam(req, "id")));
}

export async function create(req: Request, res: Response) {
  const input = createCompraSchema.parse(req.body);
  res
    .status(201)
    .json(
      await comprasService.createCompra(input, req.user!.id, req.user!.name)
    );
}

export async function update(req: Request, res: Response) {
  const input = updateCompraSchema.parse(req.body);
  res.json(await comprasService.updateCompra(getParam(req, "id"), input));
}

export async function remove(req: Request, res: Response) {
  res.json(await comprasService.deleteCompra(getParam(req, "id")));
}

export async function stats(_req: Request, res: Response) {
  res.json(await comprasService.getComprasStats());
}
