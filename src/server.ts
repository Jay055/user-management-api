import express, { type Application, type Request, type Response, type NextFunction } from 'express'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import userRouter from './routes/users.js'

dotenv.config()

const app: Application = express()

app.use(express.json())

app.use('/users', userRouter)

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack)
    res.status(500).json({ error: 'Internal Server Error' })
})

const port = process.env.PORT || 3000
const startServer = async () => {
    try {
        await connectDB()
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`)
        })
    } catch (err) {
        console.error('Startup error', err)
        process.exit(1)
    }
}

startServer()
