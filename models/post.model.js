import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content:{
        type: String,
        required: true
    },
    location:{
        city: {
            type: String,
            required: true
        },
        state: String,
        
        country:{
            type: String,
            required: true
        }
    },
    image:{
        type: String,
        default: null
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    isApproved:{
        type: Boolean,
        default: false
    }, 
    likes:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    comments:[{
        text: {
            type: String,
            required: true,
            trim: true,
            maxLength: 1000,
        }, 
        user:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        }
    }]
}, { timestamps: true});

const Post = mongoose.model("Post", postSchema);
export default Post;