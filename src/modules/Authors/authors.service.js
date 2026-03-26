import { AuthorModel } from "../../DB/model/authors.model.js";


export const addAuthor = async (inputs) => {
    const { name, nationality } = inputs;

    const checkAuthor = await AuthorModel.findOne({ name });
    if (checkAuthor) {
        throw new Error("Author Exists", { cause: { status: 409 } })
    }

    const author = await AuthorModel.insertOne({ name, nationality })
    return author
}