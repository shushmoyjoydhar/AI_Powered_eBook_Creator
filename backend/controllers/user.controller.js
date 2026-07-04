import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import cloudinary from "../utils/cloudinary.js";
import getDataUri from "../utils/datauri.js";


const generateToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn: "5d"
    })
}


const registerUser = async(req,res) =>{
    const {name,email,password} = req.body

    try {
        if(!name || !email || !password){
            return res.status(402).json({
                message: 'please fill all the fields'
            })
        }

        const userExist = await User.findOne({email});

        if(userExist){
            return res.status(402).json({
                message: 'user already exist'
            })
        }


        const user = await User.create({
            name,
            email,
            password,
        })

        if(user){
            return res.status(200).json({
                message: 'user register successfully'
            })
        }else {
            return res.status(402).json({message: "invalid user data"});
        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "server error"})
    }
}



const loginUser = async(req,res) =>{
    const {email,password} = req.body

    if(!email || !password){
        return res.status(402).json({message: 'insufficient data'})
    }

    try {
        const user = await User.findOne({email}).select('+password');


        if(user && (await user.matchPassword(password))){
            return res.status(200).json({
                message: " login successfully",
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id)
            })
        }
        else return res.status(401).json({message: "email or password not valid"});

    } catch (error) {
        console.log(error)
        return res.status(500).json({message: "invalid credentials"})
    }

}



const getProfile = async(req,res) =>{
    try {
        const user = await User.findById(req.user.id);

        return res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar,
            isPro: user.isPro
        })
        
    } catch (error) {
        return res.status(500).json({message: "server error"})
    }
}



const updateUserProfile = async(req,res) =>{
    try {
        const user = await User.findById(req.user.id);

        if(user){
            user.name = req.body.name || user.name;
            
            const updatedUser = await user.save();

            return res.status(200).json({
                _id: updatedUser._id,
                name: updatedUser.name,
                message: 'update successfully'
            })
        }else {
            return res.status(404).json({
                message: "User not found"
            })
        }
        
    } catch (error) {
        return res.status(500).json({message: "server error"})
    }
}

export{
    registerUser,
    loginUser,
    getProfile,
    updateUserProfile 
}