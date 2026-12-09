import { db } from "../database/knex.js"
import type { CriarUsuarioJogos, UsuarioJogos } from "../types/usuario_jogos.js"

class UsuarioJogosRepository {
    async create (dados: CriarUsuarioJogos): Promise<UsuarioJogos> {
        const [usuarioJogoCriado] = await db('usuario_jogos').insert(dados).returning("*")
        return usuarioJogoCriado
    }
    async getAll (): Promise<UsuarioJogos[]> {
        const usuarioJogos = await db('usuario_jogos').select("*")
        return usuarioJogos
    }
    async getById (id:string): Promise<UsuarioJogos> {
        const [usuarioJogo] = await db('jogos').where({id}).select("*")
        return usuarioJogo
    }
    async update (id: string, dados: CriarUsuarioJogos): Promise<UsuarioJogos> {
        const [usuarioJogoAtualizado] = await db('jogos').where({id}).update(dados).returning('*')
        return usuarioJogoAtualizado
    }
    async delete (id: string): Promise<UsuarioJogos> {
        const [usuarioJogoDeletado] = await db('jogos').where({id}).delete("*")
        return usuarioJogoDeletado
    }
}

export const usuarioJogosRepository = new UsuarioJogosRepository