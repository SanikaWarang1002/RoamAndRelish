import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    phone: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },

    bio: {
        type: String,
        default: "",
        maxLength: 300,
    },
    profileImage:{
        type: String,
        default: "",
    },
    travelInterests: {
        type: [String],
        default: []
    },

    followers: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    ],

    following: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    ],

    resetToken: String,
    resetTokenExpire: Date,
}, {timestamps: true});

const User = mongoose.model("User", userSchema);
export default User;

