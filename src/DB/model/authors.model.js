import { db } from "../connection.db.js";

// const authorSchema = {
//     bsonType: "object",
//     required: ["name", "nationality"],
//     properties: {
//         name: { bsonType: "string", minLength: 1 },
//         nationality: { bsonType: "string", minLength: 1 },
//     }
// }

// export const AuthorModel = await db.createCollection('authors', {
//     validator: {
//         $jsonSchema: authorSchema
//     }
// })

export const AuthorModel = db.collection('Authors')