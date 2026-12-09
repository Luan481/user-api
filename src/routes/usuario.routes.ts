import { Router } from "express";
import { usuarioController } from "../controllers/usuario.controller.js";
import { EnsuteAuth } from "../middleware/middleware.js";

export const usuarioRouter = Router()

usuarioRouter.get('/', EnsuteAuth, usuarioController.getAll)
usuarioRouter.get('/:id', EnsuteAuth, usuarioController.getById)
usuarioRouter.patch('/:id', EnsuteAuth, usuarioController.update)
usuarioRouter.delete('/:id', EnsuteAuth, usuarioController.delete)