import { Router } from "express";
import { addLogs, createLogs } from "./logs.service.js";

const router = Router();

router.post('/collection/capped', async (req, res, next) => {
    const result = await createLogs();
    return res.status(201).json({ message: "logs collection created", result })
})

router.post('/', async (req, res, next) => {
    const result = await addLogs(req.body);
    return res.status(201).json({ message: "log added successfully", result })
})

export default router