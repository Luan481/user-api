import { Router } from "express";
import { jogoController } from "../controllers/jogos.controller.js";
import { EnsuteAuth } from "../middleware/middleware.js";

export const jogosRouter = Router()

jogosRouter.post('/', EnsuteAuth, jogoController.create)
jogosRouter.get('/', EnsuteAuth, jogoController.getAll)
jogosRouter.get('/:id', EnsuteAuth, jogoController.getById)
jogosRouter.patch('/:id', EnsuteAuth, jogoController.update)
jogosRouter.delete('/:id', EnsuteAuth, jogoController.delete)