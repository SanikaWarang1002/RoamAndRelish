import express from "express";
import { getAllUsers, updateUser, deleteUser  } from "../controllers/user.controller.js";

const userRouter = express.Router();

// userRouter.post("/register", createUser);
// userRouter.post("/login", loginUser);
userRouter.get("/", getAllUsers);
userRouter.put("/:id", updateUser);
userRouter.delete("/:id", deleteUser);

export default userRouter;