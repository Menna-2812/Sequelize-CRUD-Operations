import Post from "../../DB/Models/post.model.js";
import User from "../../DB/Models/user.model.js";
import Comment from "../../DB/Models/comment.model.js";
import { ValidationError } from "sequelize";

// 1. Add new Post
export const createPost = async (req, res) => {
    try {
        const { title, content, userId } = req.body;

        if (!title || !content || !userId) {
            return res.status(400).json({ message: "Title, content and userId are required" });
        }

        const post = Post.build({ title, content, userId });
        await post.save();

        res.status(201).json({ message: "Post created successfully", post });
    } catch (error) {
        if (error instanceof ValidationError) {
            return res.status(400).json({ errors: error.errors.map(e => e.message) });
        }
        res.status(500).json({ error: error.message });
    }
};

// 2. Delete a post by ID 
export const deletePostById = async (req, res) => {
    try {
        const { postId } = req.params;
        const { userId } = req.body;

        const post = await Post.findByPk(postId);
        if (!post) return res.status(404).json({ message: "Post not found" });

        if (post.userId !== userId) {
            return res.status(403).json({ message: "You are not authorized to delete this post" });
        }

        await post.destroy();
        res.status(200).json({ message: "Post deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. Retrieve all posts with user and comments
export const getPostsDetails = async (req, res) => {
    try {
        const posts = await Post.findAll({
            attributes: ["id", "title"],
            include: [
                {
                    model: User,
                    attributes: ["id", "name"],
                },
                {
                    model: Comment,
                    attributes: ["id", "content"],
                },
            ],
        });

        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 4. Retrieve all posts with comment count
export const getPostsCommentCount = async (req, res) => {
    try {
        const posts = await Post.findAll({
            attributes: [
                "id",
                "title",
                [Post.sequelize.fn("COUNT", Post.sequelize.col("Comments.id")), "commentCount"],
            ],
            include: [
                {
                    model: Comment,
                    attributes: [],
                },
            ],
            group: ["Post.id"],
        });

        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
