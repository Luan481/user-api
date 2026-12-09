import { db } from "../database/knex.js"
import type { CriarJogos, Jogos } from "../types/jogos.js"

class JogosRepository {
    async create (dados: CriarJogos): Promise<Jogos> {
        const [jogoCriado] = await db('jogos').insert(dados).returning("*")
        return jogoCriado
    }
    async getAll (): Promise<Jogos[]> {
        const jogos = await db('jogos').select("*")
        return jogos
    }
    async getById (id:string): Promise<Jogos> {
        const [jogo] = await db('jogos').where({id}).select("*")
        return jogo
    }
    async update (id: string, dados: CriarJogos): Promise<Jogos> {
        const [jogoAtualizado] = await db('jogos').where({id}).update(dados).returning('*')
        return jogoAtualizado
    }
    async delete (id: string): Promise<Jogos> {
        const [JogoDeletado] = await db('jogos').where({id}).delete("*")
        return JogoDeletado
    }
}

export const jogosRepository = new JogosRepository