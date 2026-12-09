import 'dotenv/config'
import { usuarioRepository } from "../repositories/usuario.repository.js";
import type { CriarUsuario, Usuario } from "../types/usuario.js";
import bcrypt from 'bcrypt'

const salts = Number(process.env.SALTS)

class UsuarioService {
    async create (dados: CriarUsuario): Promise<Usuario>{
        const senhaHash = await bcrypt.hash(dados.senha, salts)
        return await usuarioRepository.create({
            ...dados,
            senha: senhaHash
        })
    }
    async getAll (): Promise<Usuario[]>{
        return await usuarioRepository.getAll()
    }
    async getById (id: string): Promise<Usuario>{
        return await usuarioRepository.getById(id)
    }
    async update (id: string, dados: CriarUsuario): Promise<Usuario>{
        return await usuarioRepository.update(id, dados)
    }
    async delete (id: string): Promise<Usuario>{
        return await usuarioRepository.delete(id)
    }
}

export const usuarioService = new UsuarioService