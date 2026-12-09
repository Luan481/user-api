import 'dotenv'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import type { LoginData, LoginResponse } from '../types/auth.js'
import { usuarioRepository } from '../repositories/usuario.repository.js'

function getJwtSecret() {
    const secret = process.env.JWT_secret
    if (!secret) {
        throw new Error('ENV precisa ser configurado')
    }
    return secret
}

class AuthService {
    async login(dados: LoginData): Promise<LoginResponse> {
        const usuario = await usuarioRepository.getByEmail(dados.email)

        if (!usuario) {
            throw new Error("Email ou senha inválido")
        }

        const senhaValida = bcrypt.compare(dados.senha, usuario.senha)

        if (!senhaValida) {
            throw new Error("Email ou senha inválido")
        }

        const secret = getJwtSecret()

        const token = jwt.sign({
            id: usuario.id,
            email: usuario.email
        },
            secret,
            {
                expiresIn: "8h"
            })
            return {
                email: usuario.email,
                token
            }
        }
}

export const authService = new AuthService