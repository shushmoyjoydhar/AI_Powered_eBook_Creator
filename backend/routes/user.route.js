import express from "express";
import {
    registerUser,
    loginUser,
    getProfile,
    updateUserProfile
} from "../controllers/user.controller.js";
import auth from "../middlewares/auth.middleware.js";


const userRouter = express.Router()

userRouter.post('/register',registerUser);
userRouter.post('/login',loginUser);
userRouter.get('/profile',auth,getProfile);
userRouter.post('/update',auth,updateUserProfile);

export default userRouter