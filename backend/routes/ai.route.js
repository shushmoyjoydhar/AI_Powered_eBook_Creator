import express from "express";
import {
    generateOutline,
    genarateChapterContent
} from "../controllers/ai.controller.js";
import auth from "../middlewares/auth.middleware.js";


const aiRouter = express.Router();
aiRouter.use(auth);

aiRouter.post("/generate-outline",generateOutline);
aiRouter.post("/generate-chapter-content",genarateChapterContent);

export default aiRouter