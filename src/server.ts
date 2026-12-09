import 'dotenv/config'
import express from 'express'
import { authRouter } from './routes/auth.routes.js'
import { usuarioRouter } from './routes/usuario.routes.js'
import { jogosRouter } from './routes/jogos.routes.js'
import { usuarioJogosRouter } from './routes/usuarioJogos.routes.js'
import { EnsuteAuth } from './middleware/middleware.js'

const PORT = process.env.PORT

const app = express()

app.use(express.json())

app.use("/auth", authRouter)
app.use(EnsuteAuth)
app.use("/usuario", usuarioRouter)
app.use("/jogos", jogosRouter)
app.use("/usuariojogos", usuarioJogosRouter)



app.listen(PORT, ()=> {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    
})