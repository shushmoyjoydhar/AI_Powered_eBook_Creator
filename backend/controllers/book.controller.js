import { Book } from '../models/book.model.js';
import cloudinary from "../utils/cloudinary.js";
import getDataUri from '../utils/datauri.js';



const createBook = async (req,res) =>{
    try {
        const {title,author,subtitle,chapters} = req.body;

        if(!title || !author){
            return res.status(400).json({message: "please provide a title and author"});
        }

        const file = req.file;
        let coverImage = "";
        let coverImageId = "";

        if(file){
            const fileUri = getDataUri(file);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content);

            coverImage = cloudResponse.secure_url
            coverImageId = cloudResponse.public_id

        }
        else{
            coverImage = process.env.DEFAULT_IMAGE
            coverImageId = process.env.DEFAULT_IMAGE_ID
        }

        const book = await Book.create({
            userId: req.user._id,
            title,
            author,
            subtitle,
            chapters,
            coverImage,
            coverImageId
        });

        return res.status(201).json(book);
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "server error"});
    }
}



const getBooks = async(req,res) =>{
    try {
        const books = await Book.find({userId: req.user._id,}).sort({createAt: -1});
        return res.status(200).json(books);
    } catch (error) {
        return res.status(500).json({message: "server error"});
    }
}


const getBookById = async(req,res) =>{
    try {
        const book = await Book.findById(req.params.id);

        if(!book){
            return res.status(404).json({message: "Book not found"});
        }

        console.log(book.userId," ",req.user._id)

        if(book.userId.toString() !== req.user._id.toString()){
            return res.status(402).json({message: "not authorized to view this"});
        }

        return res.status(200).json(book);
    } catch (error) {
        return res.status(500).json({message: "server error"});
    }
}


const updateBook = async(req,res) =>{
    try {
        const {title,author,subtitle,chapters} = req.body;
        const book = await Book.findById(req.params.id);


        if(!book){
            return res.status(404).json({message: "book not dound"});
        }

        if(book.userId.toString() !== req.user._id.toString()){
            return res.status(402).json({message: "not authorized to update this"});
        }

        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            {title,author,subtitle,chapters},
            {new: true,runValidators: true}
        );

        return res.status(200).json(updatedBook);

    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "server error"});
    }
}


const deleteBook = async(req,res) =>{
    try {
        const book = await Book.findById(req.params.id);


        if(!book){
            return res.status(404).json({message: "book not found"});
        }

        if(book.userId.toString() !== req.user._id.toString()){
            return res.status(402).json({message: "not authorized to delete this"});
        }

        if(book.coverImageId && book.coverImageId !== process.env.DEFAULT_IMAGE_ID) await cloudinary.uploader.destroy(book?.coverImageId);
        await book.deleteOne();

        return res.status(200).json({message: "Book delete successfully"});

    } catch (error) {
        console.log(error)
        return res.status(500).json({message: "server error"});
    }
}


const updateBookCover = async(req,res) =>{
    try {
        const book = await Book.findById(req.params.id);


        if(!book){
            return res.status(404).json({message: "book not dound"});
        }

        if(book.userId.toString() !== req.user._id.toString()){
            return res.status(402).json({message: "not authorized to update this"});
        }

        if(req.file){
            const fileUri = getDataUri(req.file);
            if(book.coverImageId && book.coverImageId !== process.env.DEFAULT_IMAGE_ID) await cloudinary.uploader.destroy(book?.coverImageId)
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content,{folder: "my_project/users"});

            book.coverImage = cloudResponse.secure_url;
            book.coverImageId = cloudResponse.public_id;

        }else {
            return res.status(402).json({message: "No image file provided"});
        }

        const updatedBook = await book.save();
        return res.status(200).json(updatedBook);
        
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: "server error"});
    }
}


export {
    createBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook,
    updateBookCover
}