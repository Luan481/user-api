import type { Request, Response } from "express";
import type { LoginData, LoginResponse } from "../types/auth.js";
import { error } from "node:console";
import { authService } from "../services/auth.service.js";

class AuthController {
    async login(req: Request<LoginData>, res: Response<LoginResponse | {error: string}>): Promise<Response> {
        try {
            const dados = req.body

            if(!dados.senha || !dados.email){
                return res.status(400).json({error: "Email e senha obrigatórios"})
            }

            const dadosAuth = await authService.login(dados)

            return res.status(200).json(dadosAuth)

        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })

        }
    }
}

export const authController = new AuthController