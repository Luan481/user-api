import type { Request, Response } from "express";
import { usuarioService } from "../services/usuario.service.js";
import type { CriarUsuario, Usuario } from "../types/usuario.js";
import { error } from "node:console";
import type { CriarUsuarioJogos, UsuarioJogos } from "../types/usuario_jogos.js";
import { usuarioJogosService } from "../services/usuarioJogos.service.js";

class UsuarioJogosController {
    async create(req: Request<{}, {}, CriarUsuarioJogos>, res: Response<UsuarioJogos | { error: string }>): Promise<Response> {
        try {
            const dados = req.body
            const usuarioJogos = await usuarioJogosService.create(dados)
            if (!usuarioJogos) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(201).json(usuarioJogos)
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })
        }
    }
    async getAll(req: Request, res: Response<UsuarioJogos[] | { error: string }>): Promise<Response> {
        try {
            const usuarioJogos = await usuarioJogosService.getAll()
            if (!usuarioJogos) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(200).json(usuarioJogos)
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })
        }
    }
    async getById(req: Request<{ id: string }>, res: Response<UsuarioJogos | { error: string }>): Promise<Response> {
        try {
            const id = req.params.id
            const usuarioJogo = await usuarioJogosService.getById(id)
            if (!usuarioJogo) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(200).json(usuarioJogo)
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })

        }
    }
    async update(req: Request<{ id: string }, {}, CriarUsuarioJogos>, res: Response<UsuarioJogos | { error: string }>): Promise<Response> {
        try {
            const id = req.params.id
            const dados = req.body
            const usuarioJogo = await usuarioJogosService.update(id, dados)
            if (!usuarioJogo) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(200).json(usuarioJogo)
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })

        }
    }
    async delete(req: Request<{ id: string }>, res: Response<UsuarioJogos | { error: string } | {message: string}>): Promise<Response> {
        try {
            const id = req.params.id
            const usuarioJogo = await usuarioJogosService.delete(id)
            if (!usuarioJogo) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(200).json({message: "usuario deletado!"})
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })

        }
    }
}

export const usuarioJogosController = new UsuarioJogosController