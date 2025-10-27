import mongoose from "mongoose";
const postSchema = new mongoose.Schema(
    {
        postTitle:{
            type:String,
            required: [true, 'Post title is required']
        },
        postComments:String,
        postlikes: Number
    }
);

export const postModel = mongoose.model('posts',postSchema);