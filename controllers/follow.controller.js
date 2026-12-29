import mongoose from "mongoose";
import User from "../models/user.model.js";

// Follow or unfollow another user
export const toggleFollow = async (req, res) => {
  try {
    const currentUserId = req.user.id || req.user._id;
    const { userId } = req.params;

    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    if (String(currentUserId) === String(userId)) {
      return res.status(400).json({
        message: "You cannot follow yourself",
      });
    }

    const [currentUser, targetUser] = await Promise.all([
      User.findById(currentUserId),
      User.findById(userId),
    ]);

    if (!currentUser || !targetUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const alreadyFollowing = currentUser.following.some(
      (id) => String(id) === String(userId)
    );

    if (alreadyFollowing) {
      currentUser.following.pull(userId);
      targetUser.followers.pull(currentUserId);
    } else {
      currentUser.following.addToSet(userId);
      targetUser.followers.addToSet(currentUserId);
    }

    await Promise.all([currentUser.save(), targetUser.save()]);

    return res.status(200).json({
      message: alreadyFollowing
        ? "User unfollowed successfully"
        : "User followed successfully",
      following: !alreadyFollowing,
      followersCount: targetUser.followers.length,
      followingCount: currentUser.following.length,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Get followers or following for a user
export const getConnections = async (req, res) => {
  try {
    const { userId } = req.params;
    const { type } = req.query;

    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    if (!["followers", "following"].includes(type)) {
      return res.status(400).json({
        message: "Type must be followers or following",
      });
    }

    const field = type === "followers" ? "followers" : "following";

    const user = await User.findById(userId)
      .select(field)
      .populate(field, "username profileImage bio");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(user[field]);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
