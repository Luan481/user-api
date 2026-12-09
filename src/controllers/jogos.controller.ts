import type { Request, Response } from "express";
import type { CriarJogos, Jogos } from "../types/jogos.js";
import { jogosService } from "../services/jogos.service.js";


class JogosController {
    async create(req: Request<{}, {}, CriarJogos>, res: Response<Jogos | { error: string }>): Promise<Response> {
        try {
            const dados = req.body
            const jogo = await jogosService.create(dados)
            if (!jogo) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(201).json(jogo)
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })
        }
    }
    async getAll(req: Request, res: Response<Jogos[] | { error: string }>): Promise<Response> {
        try {
            const jogos = await jogosService.getAll()
            if (!jogos) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(200).json(jogos)
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })
        }
    }
    async getById(req: Request<{ id: string }>, res: Response<Jogos | { error: string }>): Promise<Response> {
        try {
            const id = req.params.id
            const jogo = await jogosService.getById(id)
            if (!jogo) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(200).json(jogo)
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })

        }
    }
    async update(req: Request<{ id: string }, {}, CriarJogos>, res: Response<Jogos | { error: string }>): Promise<Response> {
        try {
            const id = req.params.id
            const dados = req.body
            const jogo = await jogosService.update(id, dados)
            if (!jogo) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(200).json(jogo)
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })

        }
    }
    async delete(req: Request<{ id: string }>, res: Response<Jogos | { error: string } | {message: string}>): Promise<Response> {
        try {
            const id = req.params.id
            const jogo = await jogosService.delete(id)
            if (!jogo) {
                return res.status(400).json({ error: "Pedido Inválido" })
            }

            return res.status(200).json({message: "jogo deletado!"})
        } catch (error) {
            return res.status(500).json({ error: "Erro no banco de dados" })

        }
    }
}

export const jogoController = new JogosController