import type {Request,Response }from "express";
import {Book}  from "../models/Book.js";
export const createBook=async(req:Request,res:Response)=>{
    try{
        const {title,author,genre,year}=req.body;
        const newBook=new Book({title,author,genre,year});
        await newBook.save();
        res.status(201).json(newBook);
    }catch(err){
        res.status(500).json({message:"Something went wrong",error:err});
    }
}


export const getBooks=async(req:Request,res:Response)=>{
    try{
const books=await Book.find();
res.status(200).json(books);
    }
    catch(err){
        res.status(500).json({message:"Something went wrong",error:err});
    }
}

export const getBookById=async(req:Request,res:Response)=>{
    try{
        const {id}=req.params;
        const book=await Book.findById(id);
        if(!book){
            return res.status(404).json({message:"Book not found"});
        }
        res.status(200).json(book);
    }catch(err){
        res.status(500).json({message:"Something went wrong",error:err});
    }
}

export const updateBook=async(req:Request,res:Response)=>{
    try{
        const {id}=req.params;
        const updates=req.body;
        const updatedBook=await Book.findByIdAndUpdate(id,updates,{new:true});
      if(!updatedBook){
        res.status(404).json({message:"book not found"})
      }
      res.status(200).json(updateBook);
    }catch(err){
        res.status(500).json({message:"Something went wrong",error:err});
    }
}

export const deleteBook=async(req:Request,res:Response)=>{
    try{
const book=await Book.findByIdAndDelete(req.params.id);
if(!book){
    return res.status(404).json({message:"Book not found"});
}
res.status(200).json({message:"Book deleted successfully"});
    }
    catch(err){
        res.status(500).json({message:"something went wrong",error:err})
    }
}