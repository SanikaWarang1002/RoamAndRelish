import express from "express";
import { toggleFollow, getConnections, } from "../controllers/follow.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const followRouter = express.Router();

followRouter.put("/:userId", authMiddleware, toggleFollow);
followRouter.get("/:userId", authMiddleware, getConnections);

export default followRouter;
