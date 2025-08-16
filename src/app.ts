import express, {Request, Response} from 'express';
import { AppDataSource } from './config/dataSource';
import dotenv from 'dotenv'

dotenv.config()
const PORT = process.env.PORT
const app = express()
app.use(express.json())

app.get('/', (req: Request, res: Response) => {
    res.send("Hello World!")
})

AppDataSource.initialize().then(() => {
    app.listen(PORT,()=> console.log(`Server has started on port ${PORT}`))
})