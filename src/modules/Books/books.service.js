import { db } from "../../DB/connection.db.js"
import { BookModel } from "../../DB/model/index.js"
import { LogsModel } from "../../DB/model/index.js"


export const createBooksCollection = async () => {
    await db.createCollection('Books', {
        validator: {
            title: { $exists: true }
        }
    })

    return
}

export const createIndexBooksCollection = async () => {
    const result = await BookModel.createIndex({ title: 1 })
    return result
}

export const addBook = async (inputs) => {
    const { title, author, year, genres } = inputs;
    const checkBook = await BookModel.findOne({ title })

    if (checkBook) {
        throw new Error("Book Exists", { cause: { status: 409 } })
    }
    const newBook = await BookModel.insertOne({ title, author, year, genres });
    return newBook;
}

export const addBooks = async (inputs) => {
    const titles = inputs.map(book => book.title);
    const checkBooks = await BookModel.find({
        title: { $in: titles }
    }).toArray()

    if (checkBooks.length > 0) {
        throw new Error(`Books already Exists`, { cause: { status: 409 } })
    }

    const newBooks = await BookModel.insertMany(inputs);
    return newBooks;
}

export const updateBook = async (bookName, inputs) => {

    const result = await BookModel.updateOne({ title: bookName }, { $set: { ...inputs } });
    if (result.matchedCount == 0) {
        throw new Error("Books Doesnt Exist", { cause: { status: 404 } })
    }
    return result;
}

export const getBook = async (title) => {

    const result = await BookModel.findOne({ title });
    if (!result) {
        throw new Error("Books Doesnt Exist", { cause: { status: 404 } })
    }
    return result;
}

export const getBooksByYear = async (from, to) => {

    const result = await BookModel.find({
        $and: [
            { year: { $gt: from } },
            { year: { $lt: to } }
        ]
    }).toArray()
    if (!result.length) {
        throw new Error("Books Doesnt Exist", { cause: { status: 404 } })
    }
    return result;
}

export const getBooksByGenre = async (genre) => {

    const result = await BookModel.find({ genres: { $in: [genre] } }).toArray()
    if (!result.length) {
        throw new Error("Books Doesnt Exist", { cause: { status: 404 } })
    }
    return result;
}

export const booksSkipLimit = async () => {

    const result = await BookModel.find({}).skip(2).limit(3).sort({ year: -1 }).toArray()
    if (!result.length) {
        throw new Error("Books Not Found 😭", { cause: { status: 404 } })
    }
    return result;
}

export const booksYearInt = async () => {

    const result = await BookModel.find({ year: { $type: 16 } }).toArray()
    if (!result.length) {
        throw new Error("Books Not Found 😭", { cause: { status: 404 } })
    }
    return result;
}

export const booksExcludeGenres = async () => {

    const result = await BookModel.find({ genres: { $nin: ['Horror', "Science Fiction"] } }).toArray()
    if (!result.length) {
        throw new Error("Books Not Found 😭", { cause: { status: 404 } })
    }
    return result;
}

export const deleteBooks = async (year) => {

    const result = await BookModel.deleteMany({ year: { $lt: year } })
    if (result.deletedCount == 0) {
        throw new Error("Books Not Found 😭", { cause: { status: 404 } })
    }
    return result;
}

export const aggregateBooks1 = async () => {

    const result = await BookModel.aggregate(
        [
            {
                $match: {
                    year: { $gt: 2000 }
                }
            },
            {
                $sort: {
                    year: -1
                }
            }
        ]
    ).toArray()

    if (!result.length) {
        throw new Error("Books Not Found 😭", { cause: { status: 404 } })
    }
    return result;
}

export const aggregateBooks2 = async () => {

    const result = await BookModel.aggregate(
        [
            {
                $match: {
                    year: { $gt: 2000 }
                }
            },
            {
                $project: {
                    year: 1,
                    title: 1,
                    author: 1,
                    _id: 0
                }
            }
        ]
    ).toArray()

    if (!result.length) {
        throw new Error("Books Not Found 😭", { cause: { status: 404 } })
    }
    return result;
}

export const aggregateBooks3 = async () => {

    const result = await BookModel.aggregate(
        [
            {
                $unwind: {
                    path: "$genres"
                }
            }
        ]
    ).toArray()

    if (!result.length) {
        throw new Error("Books Not Found 😭", { cause: { status: 404 } })
    }
    return result;
}

export const aggregateBooks4 = async () => {

    const result = await LogsModel.aggregate(
        [
            {
                $lookup: {
                    from: "Books",
                    localField: "book_id",
                    foreignField: "_id",
                    as: "Book_details"
                }
            },
            {
                $project: {
                    action: 1,
                    _id: 0,
                    "Book_details.title": 1,
                    "Book_details.author": 1,
                    "Book_details.year": 1
                }
            }
        ]
    ).toArray()

    if (!result.length) {
        throw new Error("Books Not Found 😭", { cause: { status: 404 } })
    }
    return result;
}