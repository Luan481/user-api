import { Router } from "express";
import { usuarioController } from "../controllers/usuario.controller.js";
import { authController } from "../controllers/auth.controller.js";

export const authRouter = Router()

authRouter.post('/registro', usuarioController.create)
authRouter.post('/login', authController.login)