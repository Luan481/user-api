import { usuarioJogosRepository } from "../repositories/usuarioJogos.repository.js"
import type { CriarUsuarioJogos, UsuarioJogos } from "../types/usuario_jogos.js"

class UsuarioJogosService {
    async create (dados: CriarUsuarioJogos): Promise<UsuarioJogos>{
        return await usuarioJogosRepository.create(dados)
    }
    async getAll (): Promise<UsuarioJogos[]>{
        return await usuarioJogosRepository.getAll()
    }
    async getById (id: string): Promise<UsuarioJogos>{
        return await usuarioJogosRepository.getById(id)
    }
    async update (id: string, dados: CriarUsuarioJogos): Promise<UsuarioJogos>{
        return await usuarioJogosRepository.update(id, dados)
    }
    async delete (id: string): Promise<UsuarioJogos>{
        return await usuarioJogosRepository.delete(id)
    }
}

export const usuarioJogosService = new UsuarioJogosService