import express from "express";
import { splitTaskAI } from "../controllers/aiController.js";

const router = express.Router();
router.post("/split-task", splitTaskAI);

export default router;
