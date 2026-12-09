import { jogosRepository } from "../repositories/jogos.repository.js"
import type { CriarJogos, Jogos } from "../types/jogos.js"

class JogosService {
    async create (dados: CriarJogos): Promise<Jogos>{
        return await jogosRepository.create(dados)
    }
    async getAll (): Promise<Jogos[]>{
        return await jogosRepository.getAll()
    }
    async getById (id: string): Promise<Jogos>{
        return await jogosRepository.getById(id)
    }
    async update (id: string, dados: CriarJogos): Promise<Jogos>{
        return await jogosRepository.update(id, dados)
    }
    async delete (id: string): Promise<Jogos>{
        return await jogosRepository.delete(id)
    }
}

export const jogosService = new JogosService