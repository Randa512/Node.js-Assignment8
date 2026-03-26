import { db } from "../connection.db.js";

// const bookSchema = {
//     bsonType: "object",
//     required: ["title", "author", "year", "genres"],
//     properties: {
//         title: { bsonType: "string", minLength: 1 },
//         author: { bsonType: "string", minLength: 1 }
//     }
// }

// export const BookModel = await db.createCollection('books', {
//     validator: {
//         $jsonSchema: bookSchema
//     }
// })

export const BookModel = db.collection('Books')