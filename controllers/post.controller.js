import Post from "../models/post.model";
import User from "../models/user.model";
import mongoose from "mongoose";

// Create Post

export const createPost = async(req, res) =>{
    try{
        const { title, content, location, city, state, country } = req.body;

        if(!title || !content || !city || !country) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if(!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }


        const post = new Post({
            title,
            content,
            location: {
                city,
                state,
                country
            },
            user: req.user._id, 
            image: req.file ? req.file.filename : null,
            isApproved: false
        });

        await post.save();
        res.status(201).json({
            message: "Post created successfully", 
            post});
            
    }catch(err){
        res.status(500).json({ message: err.message });
    }
};

// Get My Posts
export const getMyPosts = async (req, res) =>{
    try{
        if(!req.user) {
            return res.status(401).json({message: "Unathorized"});
        }

        const posts = await Post.find({user: req.user._id}).populate("user", "username").sort({createdAt: -1});
        res.json(posts);
    }catch(err) {
        res.status(500).json({message: err.message});
    }
};

// Get Other Approved Posts
export  const getOtherPosts = async (req, res) =>{
    try{
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const posts = await Post.find({
            user: { $ne: req.user._id },
            isApproved: true
        }).populate("user", "username").sort({createdAt: -1});
        res.json(posts);
    }catch(err) {
        console.log(err);
        res.status(500).json({message: err.message});
    }
}

// Update Post
export const updatePost = async (req, res) =>{
    try{
        const post = await Post.findById(req.params.id);

        if(!post) return res.status(404).json({ message: "Post not found" });

        if(post.user.toString() !== req.user._id) {
           return res.status(403).json({ message: "unauthorized" });
        }

        const { title, content, city, state, country} = req.body;
    
        if (title) post.title = title;
        if (content) post.content = content;

        if (city) post.location.city = city;
        if (state) post.location.state = state;
        if (country) post.location.country = country;

    
        if (req.file) {
            post.image = req.file.filename;
        }

  
        post.isApproved = false;

        await post.save();

        res.json(post);
    }catch(err){
        res.status(500).json({message: err.message});
    }
};


// Delete Post 
export const deletePost = async (req, res) =>{
    const post = await Post.findById(req.params.id)

    if(post.user.toString() !== req.user._id) {
        return res.status(403).json({ message: "Unauthorized" });
    }

    await post.deleteOne();
    res.json({ message: "Deleted successfully"});
};

// 
export const getUserProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const user = await User.findOne({ username }).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const posts = await Post.find({ user: user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      user,
      posts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Like or unlike a post
export const toggleLike = async (req, res) => {
try {
const userId = req.user?._id || req.user?.id;
const { id: postId } = req.params;

if (!userId) {
  return res.status(401).json({
    message: "Please log in first",
  });
}

if (!mongoose.isValidObjectId(postId)) {
  return res.status(400).json({
    message: "Invalid post ID",
  });
}

const post = await Post.findById(postId);

if (!post) {
  return res.status(404).json({
    message: "Post not found",
  });
}

if (!post.isApproved) {
  return res.status(403).json({
    message: "You cannot like an unapproved post",
  });
}

// Initialize likes if missing and ignore any null entries
if (!post.likes) {
  post.likes = [];
}

post.likes = post.likes.filter((id) => id != null);

const alreadyLiked = post.likes.some(
  (id) => String(id) === String(userId)
);

if (alreadyLiked) {
  post.likes.pull(userId);
} else {
  post.likes.addToSet(userId);
}

await post.save();

return res.status(200).json({
  message: alreadyLiked ? "Post unliked" : "Post liked",
  liked: !alreadyLiked,
  userId: String(userId),
  likes: post.likes.map((id) => String(id)),
  likesCount: post.likes.length,
});

} catch (error) {
console.error("Toggle like error:", error);

return res.status(500).json({
  message: error.message,
});

}
};

// Add a comment
export const addComment = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id;
    const text = req.body.text?.trim();

    if (!userId) {
      return res.status(401).json({ message: "Please log in first" });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    if (!text) {
      return res.status(400).json({
        message: "Please enter a comment",
      });
    }

    if (text.length > 1000) {
      return res.status(400).json({
        message: "Comment cannot exceed 1000 characters",
      });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (!post.isApproved) {
      return res.status(403).json({
        message: "You cannot comment on an unapproved post",
      });
    }

    post.comments.push({
      user: userId,
      text,
    });

    await post.save();

    await post.populate("comments.user", "username profileImage");

    const newComment = post.comments[post.comments.length - 1];

    return res.status(201).json({
      message: "Comment added successfully",
      comment: newComment,
      commentsCount: post.comments.length,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};