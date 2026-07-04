import jwt from "jsonwebtoken";
import {User} from '../models/user.model.js';


const auth = async(req,res,next) =>{
    let token;

    if(
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ){
        try {
            token = req.headers.authorization.split(" ")[1];

            const decoded = jwt.verify(token,process.env.JWT_SECRET);
            
            req.user = await User.findById(decoded.id).select('-password');
            next()

        } catch (error) {
            console.log(error)
            return res.status(402).json({message: "Not authorized, no token"});
        }
    }
}

export default auth;