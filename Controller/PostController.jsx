import { ObjectId } from "mongodb"; // This might not be needed anymore if you're using Mongoose's _id handling
import { postModel } from ""; // Ensure that postModel is properly imported from your Mongoose model

// PostCreate: Create a new post
export const PostCreate = async (req, res) => {
    try {
        const { postTitle, postComments, postLikes } = req.body;
        // Use Mongoose to create a new post
        const result = await postModel.create({ postTitle, postComments, postLikes });
        res.send({ result, message: "Post inserted" });
    } catch (error) {
        console.log(error);
        res.send({ errorMessage: error.message });
    }
};

// PostGet: Get all posts
export const PostGet = async (req, res) => {
    try {
        // Use Mongoose to find all posts (no need to interact with raw MongoDB collections)
        const result = await postModel.find({});
        res.send({ result });
    } catch (error) {
        console.log(error);
        res.send({ errorMessage: error.message });
    }
};

// PostGetbyId: Get a post by its ID
export const PostGetbyId = async (req, res) => {
    let { id } = req.params;
    try {
        // Use Mongoose's ObjectId to fetch a post by its ID
        const result = await postModel.findById(id); // Mongoose handles ObjectId conversion automatically
        res.send(result);
    } catch (error) {
        console.log(error);
        res.send({ errorMessage: error.message });
    }
};

// PostdeletebyId: Delete a post by its ID
export const PostdeletebyId = async (req, res) => {
    let { id } = req.params;
    try {
        // Use Mongoose to delete a post by its ID
        const result = await postModel.deleteOne({ _id: id }); // Mongoose will handle _id conversion internally
        res.send({ message: "Item deleted successfully" });
    } catch (error) {
        console.log(error);
        res.send({ errorMessage: error.message });
    }
};

// PostupdatebyId: Update a post by its ID
export const PostupdatebyId = async (req, res) => {
    let { id } = req.params;
    try {
        const { postTitle, postComments, postLikes } = req.body;
        // Use Mongoose to update the post by ID
        const result = await postModel.updateOne(
            { _id: id }, // Mongoose automatically handles ObjectId conversion
            { $set: { postTitle, postComments, postLikes } }
        );
        res.send({ message: "Item updated successfully" });
    } catch (error) {
        console.log(error);
        res.send({ errorMessage: error.message });
    }
};
