import 'dotenv/config'
import jwt from 'jsonwebtoken'
import type { NextFunction, Request, Response } from 'express'


interface JwtPayLoad {
    id: string
    email: string
}

interface AuthReq extends Request {
    user?: JwtPayLoad
}
export const EnsuteAuth = (req: AuthReq, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({ error: "Token Inválido" })
    }

    const [, token] = authHeader.split(' ')

    if (!token) {
        return res.status(401).json({ error: "Token Inválido" })
    }

    const secret = process.env.JWT_SECRET

    if (!secret) {
        return res.status(401).json({ error: "JWT_SECRET Inválido" })
    }

    try {
        const decode = jwt.verify(token, secret) as JwtPayLoad

        req.user = decode

        return next()
    } catch (error) {
        return res.status(500).json({ error: "Sem permissão" })
    }
}