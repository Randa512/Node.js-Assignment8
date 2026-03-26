import { MongoClient } from "mongodb";
import { DB_NAME, DB_URI } from "../../config/config.service.js";

const client = new MongoClient(DB_URI);

//de makan use.dbname
export const db = client.db(DB_NAME);

export const authenticateDB = async () => {
    try {
        await client.connect();
        console.log(`DB Connected Successfully 😎`)
    } catch (error) {
        console.log(`Fail to connect to DB ${error}`)
    }
}