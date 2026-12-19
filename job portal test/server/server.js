import express from "express"
import dotenv from "dotenv"
import cors from 'cors'
import connectDB from './config/db.js'
import UserRouter from './routes/userRoutes.js'

dotenv.config()
const app = express()

app.use(express.json())
app.use(cors())

app.use('/users',UserRouter)

const port = process.env.PORT || 5000

app.get('/', (req,res) => {
    res.json ({message: "hello"})
})

app.listen(port, () => {
     console.log(`server ruuning at ${port}`)
})

connectDB()