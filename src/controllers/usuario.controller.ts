import type { Request, Response } from "express";
import { usuarioService } from "../services/usuario.service.js";
import type { CriarUsuario, Usuario } from "../types/usuario.js";
import { error } from "node:console";

class UsuarioController {
    async create(req: Request<{}, {}, CriarUsuario>, res: Response<Usuario | { error: string }>): Promise<Response> {
        try {
            const dados = req.body
            const usuario = await usuarioService.create(dados)
            if (!usuario) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(201).json(usuario)
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })
        }
    }
    async getAll(req: Request, res: Response<Usuario[] | { error: string }>): Promise<Response> {
        try {
            const usuario = await usuarioService.getAll()
            if (!usuario) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(200).json(usuario)
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })
        }
    }
    async getById(req: Request<{ id: string }>, res: Response<Usuario | { error: string }>): Promise<Response> {
        try {
            const id = req.params.id
            const usuario = await usuarioService.getById(id)
            if (!usuario) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(200).json(usuario)
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })

        }
    }
    async update(req: Request<{ id: string }, {}, CriarUsuario>, res: Response<Usuario | { error: string }>): Promise<Response> {
        try {
            const id = req.params.id
            const dados = req.body
            const usuario = await usuarioService.update(id, dados)
            if (!usuario) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(200).json(usuario)
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })

        }
    }
    async delete(req: Request<{ id: string }>, res: Response<Usuario | { error: string } | {message: string}>): Promise<Response> {
        try {
            const id = req.params.id
            const usuario = await usuarioService.delete(id)
            if (!usuario) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(200).json({message: "usuario deletado!"})
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })

        }
    }
}

export const usuarioController = new UsuarioController