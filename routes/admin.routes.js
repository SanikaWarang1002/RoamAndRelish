import express from "express";
import { getAllPosts, approvePost, deletePost, getAllUsers, deleteUser, changeUserRole } from "../controllers/admin.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const adminRouter = express.Router();

adminRouter.get("/posts", authMiddleware, adminMiddleware, getAllPosts);
adminRouter.put("/approve/:id", authMiddleware, adminMiddleware, approvePost);
adminRouter.delete("/post/:id", authMiddleware, adminMiddleware, deletePost);
adminRouter.get("/users", authMiddleware, adminMiddleware, getAllUsers);
adminRouter.delete("/user/:id", authMiddleware, adminMiddleware, deleteUser);
adminRouter.put("/user/role/:id", authMiddleware, adminMiddleware, changeUserRole);

export default adminRouter;