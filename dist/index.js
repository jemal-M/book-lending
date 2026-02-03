import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import bookRouter from "./routes/books.routes.js";
import userRouter from "./routes/users.routes.js";
import borrowRouter from "./routes/borrow.routes.js";
// dotenv.config()
const app = express();
app.use(bodyParser.json());
const port = process.env.PORT || 5000;
// routes
app.use("/books", bookRouter);
app.use("/users", userRouter);
app.use("/borrow", borrowRouter);
mongoose.connect(process.env.MONGO_URI || "", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.error("Error connecting to MongoDB:", err);
});
//# sourceMappingURL=index.js.map