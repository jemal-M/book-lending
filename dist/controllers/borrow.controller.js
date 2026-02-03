import { Book } from "../models/Book.js";
import { User } from "../models/User.js";
export const borrowBook = async (req, res) => {
    try {
        const { userId, bookId } = req.body;
        const user = await User.findById(userId);
        if (!user) {
            res.status(404).json({ message: "User not found" });
            const book = await Book.findById(bookId);
            if (!book) {
                res.status(404).json({ message: "Book not found" });
            }
            if (!book.isAvailable) {
                res.status(400).json({ message: "Book is not available" });
            }
            book.isAvailable = false;
            book.borrowedby = userId;
            await book?.save();
            res.status(200).json({ message: `Book borrowed successfully by ${user.name}` });
        }
    }
    catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error });
    }
};
export const returnBook = async (req, res) => {
    try {
        const { bookId } = req.body;
        const book = await Book.findById(bookId);
        if (!book) {
            res.status(404).json({ message: "Book not found" });
        }
        if (book.isAvailable) {
            res.status(400).json({ message: "Book is already available in library" });
        }
        book.isAvailable = true;
        book.borrowedby = "";
        await book?.save();
        res.status(200).json({ message: "Book returned successfully" });
    }
    catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error });
    }
};
//# sourceMappingURL=borrow.controller.js.map