import { db } from "../connection.db.js";

// const logSchema = {
//     bsonType: "object",
//     required: ["book_id", "action"],
//     properties: {
//         book_id: { bsonType: "string", minLength: 1 },
//         action: { bsonType: "string", minLength: 1 }
//     }
// }

// export const logModel = await db.createCollection('logs', {
//     capped: true,
//     size: 1048576,
//     validator: {
//         $jsonSchema: logSchema
//     }
// })

export const LogsModel = db.collection('Logs')