import { Router } from "express";
import { createUser, getUsers } from "../controllers/users.controller.js";
const userRouter = Router();
userRouter.post("/", createUser);
userRouter.get("/", getUsers);
export default userRouter;
//# sourceMappingURL=users.routes.js.map