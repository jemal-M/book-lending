import { Schema ,model,Document} from "mongoose";
export interface IBook extends Document {
    title: string;
    author:String;
    genre:String;
    year:number;
    isAvailable:boolean;
    borrowedby?:string;
}
const bookScema=new Schema<IBook>({
    title:{type:String,required:true},
    author:{type:String,required:true},
    genre:{type:String,required:true},
    year:{type:Number,required:true},
    isAvailable:{type:Boolean,default:true},
    borrowedby:{type:String,default:null}
});
export const Book=model<IBook>("Book",bookScema);