import {User} from "../models/user.model.js";

export const signup=async(req,res)=>{
    try {
        const {username,email,password}=req.body;
        const existinguser=await User.findOne({email});
        if(existinguser){
            return res.status(400).json({message:"user has already used this email"});
        }
        const newuser=await User.create({
            username,
            email,
            password
        });
        res.status(201).json({message:"signup Successfully",userId:newuser._id

        });

        
    } catch (error) {
        res.status(500).json({
            message:"something went wrong",
            error:error.message
        });
        
    }
}