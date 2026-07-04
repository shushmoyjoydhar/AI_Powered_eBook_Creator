import express from "express";
import {
    exportAsDocument,
    exportAsPDF
} from "../controllers/export.controller.js";
import auth from "../middlewares/auth.middleware.js";
import upload from '../middlewares/upload.middleware.js'


const exportRouter = express.Router();
exportRouter.use(auth);

exportRouter.get("/:id/docx",exportAsDocument);
exportRouter.get("/:id/pdf",exportAsPDF);

export default exportRouter