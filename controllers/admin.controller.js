import Post from "../models/post.model.js";
import User from "../models/user.model.js";

// Get all posts

export const getAllPosts = async (req, res) =>{
    try{
        const posts = await Post.find().populate("user", "username email").sort({createdAt: -1});

        res.status(200).json(posts);
    }catch(err){
        res.status(500).json({ message: err.message });
    }
};


// Aprrove post
export const approvePost = async (req, res) =>{
    try{
        const {id} = req.params;

        const post = await Post.findById(req.params.id);

        if(!post) {
            return res.status(404).json({ message: "Post not found"});
        }

        post.isApproved = true;
        await post.save();

        res.status(200).json({
            message: "Post approved successfully",
            post
        });
    }catch(err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete post

export const deletePost = async (req, res) =>{
    try{
        const {id} = req.params;

        const post = await Post.findByIdAndDelete(id);

        if(!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.status(200).json({
            message: "Post deleted successfully"
        });
    }catch(err) {
        res.status(500).json({ message: err.message });
    }
};

// Get all users

export const getAllUsers = async (req, res) =>{
    try{
        const users = await User.find().select("-password");

        res.status(200).json(users);
    }catch(err){
        res.status(500).json({ message: err.message });
    }
};

// Delete user 
export const deleteUser = async (req, res) =>{
    try{
        const {id} = req.params;

        const user = await User.findByIdAndDelete(req.params.id);

        if(!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message: "User dleted successfully"
        });
    }catch(err) {
        res.status(500).json({ message: err.message });
    }
};

export const changeUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    );

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};