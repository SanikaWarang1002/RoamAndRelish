import express from "express";
import { createPost, getMyPosts, getOtherPosts, updatePost, deletePost, getUserProfile, toggleLike, addComment} from "../controllers/post.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";
import upload from "../middlewares/uploads.middleware.js";
import Post from "../models/post.model";

const postRouter = express.Router();

postRouter.post("/",authMiddleware, upload.single("image"), createPost);
postRouter.get("/mine",authMiddleware, getMyPosts);
postRouter.get("/others",authMiddleware, getOtherPosts);
postRouter.put("/:id",authMiddleware, upload.single("image"), updatePost);
postRouter.delete("/:id",authMiddleware, deletePost);
postRouter.get("/profile/:username", getUserProfile);
postRouter.put("/:id/like", authMiddleware, toggleLike);
postRouter.post("/:id/comment", authMiddleware, addComment);


postRouter.put("/approve/:id", authMiddleware, adminMiddleware, async (req, res) =>{
    try{
        const post = await Post.findById(req.params.id);

        if(!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        post.approved = true;
        await post.save();

        res.json({ message: "Post approved", post});
    }catch(err){
        res.status(500).json({ message: err.message });
    }
});


export default postRouter;