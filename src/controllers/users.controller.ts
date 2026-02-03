import type { Request,Response } from "express";
import { User } from "../models/User.js";
export const createUser=async(req:Request,res:Response)=>{
    try{
const user=new User(req.body);
await user.save();
res.status(201).json(user);
    }
    catch(err){
        res.status(500).json({message:"Something went wrong",error:err});
    }
}
export const getUsers=async(req:Request,res:Response)=>{
    try {
        const users=await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({message:"Something went wrong",error:error});
    }
}