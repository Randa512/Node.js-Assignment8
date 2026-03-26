import { Router } from "express";
import { addBook, addBooks, aggregateBooks1, aggregateBooks2, aggregateBooks3, aggregateBooks4, booksExcludeGenres, booksSkipLimit, booksYearInt, createBooksCollection, createIndexBooksCollection, deleteBooks, getBook, getBooksByGenre, getBooksByYear, updateBook } from "./books.service.js";

const router = Router();

router.post("/collection", async (req, res, next) => {
    const result = await createBooksCollection();
    return res.status(201).json({ message: "Books Collection Created", result })
})

router.post("/", async (req, res, next) => {
    const Book = await addBook(req.body);
    return res.status(201).json({ message: "Book Inserted Successfully", Book })
})

router.patch("/:bookName", async (req, res, next) => {
    const Book = await updateBook(req.params.bookName, req.body);
    return res.status(200).json({ message: "Book Updated Successfully", Book })
})

router.post("/batch", async (req, res, next) => {
    const Books = await addBooks(req.body);
    return res.status(201).json({ message: "Books Inserted Successfully", Books })
})

router.post("/collection/index", async (req, res, next) => {
    const result = await createIndexBooksCollection();
    return res.status(201).json({ message: "Title Index Created", result })
})

router.get("/title", async (req, res, next) => {
    console.log(req.query.title)
    const result = await getBook(req.query.title);
    return res.status(200).json({ message: "Book Found", result })
})

router.get("/year", async (req, res, next) => {
    console.log(req.query.from, req.query.to)
    const from = Number(req.query.from)
    const to = Number(req.query.to)
    const result = await getBooksByYear(from, to);
    return res.status(200).json({ message: "Books Found", result })
})

router.get("/genre", async (req, res, next) => {
    const result = await getBooksByGenre(req.query.genre);
    return res.status(200).json({ message: "Books Found", result })
})

router.get("/skip-limit", async (req, res, next) => {
    const result = await booksSkipLimit();
    return res.status(200).json({ message: "Books Found", result })
})

router.get("/year-integer", async (req, res, next) => {
    const result = await booksYearInt();
    return res.status(200).json({ message: "Books Found 😎✅", result })
})

router.get("/exclude-genres", async (req, res, next) => {
    const result = await booksExcludeGenres()
    return res.status(200).json({ message: "Books Found 😎✅", result })
})

router.delete("/before-year", async (req, res, next) => {
    const year = Number(req.query.year)
    const result = await deleteBooks(year)
    return res.status(200).json({ message: "Books Deleted 😎✅", result })
})

router.get("/aggregate1", async (req, res, next) => {
    const result = await aggregateBooks1()
    return res.status(200).json({ message: "Books Filtered 😎✅", result })
})

router.get("/aggregate2", async (req, res, next) => {
    const result = await aggregateBooks2()
    return res.status(200).json({ message: "Books Filtered 😎✅", result })
})

router.get("/aggregate3", async (req, res, next) => {
    const result = await aggregateBooks3()
    return res.status(200).json({ message: "Books Filtered 😎✅", result })
})

router.get("/aggregate4", async (req, res, next) => {
    const result = await aggregateBooks4()
    return res.status(200).json({ message: "Books Filtered 😎✅", result })
})

export default router