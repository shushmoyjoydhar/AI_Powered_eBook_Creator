import express from "express";
import {
    createBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook,
    updateBookCover
} from "../controllers/book.controller.js";
import auth from "../middlewares/auth.middleware.js";
import upload from '../middlewares/upload.middleware.js'




const bookRouter = express.Router();
bookRouter.use(auth);

bookRouter.route('/').post(createBook).get(getBooks);
bookRouter.route('/:id').get(getBookById).put(updateBook).delete(deleteBook);
bookRouter.route("/cover/:id").put(upload,updateBookCover);


export default bookRouter