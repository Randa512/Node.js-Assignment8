import { Router } from "express";
import { addAuthor } from "./authors.service.js";

const router = Router();

router.post("/collection", async (req, res, next) => {
    const result = await addAuthor(req.body);
    return res.status(201).json({ message: "author added", result })
})

export default router