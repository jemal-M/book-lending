import { Schema, model, Document } from "mongoose";
const bookScema = new Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    genre: { type: String, required: true },
    year: { type: Number, required: true },
    isAvailable: { type: Boolean, default: true },
    borrowedby: { type: String, default: null }
});
export const Book = model("Book", bookScema);
//# sourceMappingURL=Book.js.map