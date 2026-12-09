import { db } from "../database/knex.js";
import type { CriarUsuario, Usuario } from "../types/usuario.js";

class UsuarioRepository {
    async create (dados: CriarUsuario): Promise<Usuario> {
        const [usuarioCriado] = await db('usuario').insert(dados).returning("*")
        return usuarioCriado
    }
    async getAll (): Promise<Usuario[]> {
        const usuarios = await db('usuario').select("*")
        return usuarios
    }
    async getByEmail (email: string): Promise<Usuario> {
        const [usuario] = await db('usuario').where({email}).select("*")
        return usuario
    }
    async getById (id:string): Promise<Usuario> {
        const [usuario] = await db('usuario').where({id}).select("*")
        return usuario
    }
    async update (id: string, dados: CriarUsuario): Promise<Usuario> {
        const [usuarioAtualizado] = await db('usuario').where({id}).update(dados).returning('*')
        return usuarioAtualizado
    }
    async delete (id: string): Promise<Usuario> {
        const [usuarioDeletado] = await db('usuario').where({id}).delete("*")
        return usuarioDeletado
    }
}

export const usuarioRepository = new UsuarioRepository