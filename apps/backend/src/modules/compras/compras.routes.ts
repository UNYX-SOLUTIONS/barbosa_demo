import { Router } from "express";
import { requireAuth } from "../../middleware/auth.js";
import * as controller from "./compras.controller.js";

export const comprasRouter = Router();

comprasRouter.use(requireAuth);

comprasRouter.get("/estadisticas", controller.stats);
comprasRouter.get("/", controller.list);
comprasRouter.get("/:id", controller.getOne);
comprasRouter.post("/", controller.create);
comprasRouter.put("/:id", controller.update);
comprasRouter.delete("/:id", controller.remove);
