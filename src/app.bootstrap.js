import express from "express";
import { NODE_ENV, PORT } from "../config/config.service.js"
import { authenticateDB } from "./DB/connection.db.js";
import { bookRouter } from "./modules/Books/index.js";
import { authorRouter } from "./modules/Authors/index.js";
import { logsRouter } from "./modules/Logs/index.js";

const bootstrap = async () => {
    const app = express();

    await authenticateDB();

    app.use(express.json())

    app.get('/', (req, res, next) => {
        return res.status(200).json({ message: "welcome to the landing page" })
    })

    // app.use('/auth', authRouter)
    app.use('/books', bookRouter)
    app.use('/authors', authorRouter)
    app.use('/logs', logsRouter)

    app.use('{/*dummy}', (req, res) => {
        return res.status(404).json({ message: "Invalid application routing" })
    })

    app.use((error, req, res, next) => {
        const status = error.cause?.status ?? 500
        return res.status(status).json({
            error_message:
                status == 500 ? 'something went wrong' : error.message ?? 'something went wrong',
            stack: NODE_ENV == "development" ? error.stack : undefined
        })
    })

    app.listen(PORT, '127.0.0.1', 511, () => {
        console.log(`server is running on PORT ==> ${PORT} 🚀`);
    })
}

export default bootstrap