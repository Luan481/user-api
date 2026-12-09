import { Router } from "express";
import { usuarioJogosController } from "../controllers/usuarioJogos.controller.js";
import { EnsuteAuth } from "../middleware/middleware.js";

export const usuarioJogosRouter = Router()

usuarioJogosRouter.post('/', EnsuteAuth, usuarioJogosController.create)
usuarioJogosRouter.get('/', EnsuteAuth, usuarioJogosController.getAll)
usuarioJogosRouter.get('/:id', EnsuteAuth, usuarioJogosController.getById)
usuarioJogosRouter.patch('/:id', EnsuteAuth, usuarioJogosController.update)
usuarioJogosRouter.delete('/:id', EnsuteAuth, usuarioJogosController.delete)