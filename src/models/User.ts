import { Schema,model,Document } from "mongoose";
export interface IUser extends Document{
    name:{type:string;};
    email:{type:String}
}
const userSchema= new Schema<IUser>({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true}
});
export const User=model<IUser>("User",userSchema);