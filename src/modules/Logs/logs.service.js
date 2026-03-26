import { ObjectId } from "mongodb"
import { db } from "../../DB/connection.db.js"
import { LogsModel } from "../../DB/model/logs.model.js"
import { BookModel } from "../../DB/model/books.model.js"



export const createLogs = async () => {
    await db.createCollection('Logs', {
        capped: true,
        size: 1048576
    })
    return
}

export const addLogs = async (inputs) => {
    const { book_id, action } = inputs;
    const bookObjectId = new ObjectId(book_id);
    const checkBook = await BookModel.findOne({ _id: bookObjectId })
    if (!checkBook) {
        throw new Error("Book Doesnt Exist", { cause: { status: 404 } })
    }

    const checkLog = await LogsModel.findOne({ book_id: bookObjectId, action })
    console.log(checkLog)
    if (checkLog) {
        throw new Error("Log Already Exists", { cause: { status: 409 } })
    }

    const newLog = await LogsModel.insertOne({ book_id: bookObjectId, action })
    return newLog
}