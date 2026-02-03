import Comment from "../../DB/Models/comment.model.js";
import { Op } from "sequelize";
import Post from "../../DB/Models/post.model.js";
import User from "../../DB/Models/user.model.js";
import { ValidationError } from "sequelize";

// 1. Create a bulk of comments
export const createBulkComments = async (req, res) => {
    try {
        const comments = req.body; 

        if (!Array.isArray(comments) || comments.length === 0) {
            return res.status(400).json({ message: "Array of comments is required" });
        }

        const createdComments = await Comment.bulkCreate(comments);
        res.status(201).json({ message: "Comments created successfully", createdComments });
    } catch (error) {
        if (error instanceof ValidationError) {
            return res.status(400).json({ errors: error.errors.map(e => e.message) });
        }
        res.status(500).json({ error: error.message });
    }
};

// 2. Update comment by ID (only owner)
export const updateCommentById = async (req, res) => {
    try {
        const { commentId } = req.params;
        const { userId, content } = req.body;

        const comment = await Comment.findByPk(commentId);
        if (!comment) return res.status(404).json({ message: "Comment not found" });

        if (comment.userId !== userId) {
            return res.status(403).json({ message: "You are not authorized to update this comment" });
        }

        await comment.update({ content });
        res.status(200).json({ message: "Comment updated successfully", comment });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. Find or create a comment
export const findOrCreateComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;

    if (!postId || !userId || !content) {
      return res.status(400).json({ message: "postId, userId, and content are required" });
    }

    const [comment, created] = await Comment.findOrCreate({
      where: { postId, userId, content }, 
      defaults: { postId, userId, content } 
    });

    res.status(200).json({
      comment,
      created,
      message: created ? "Comment created" : "Comment already exists"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// 4. Search comments by word
export const searchComments = async (req, res) => {
  try {
    const { word } = req.query;
    if (!word) {
      return res.status(400).json({ message: "Query parameter 'word' is required" });
    }
    const { rows, count } = await Comment.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`
        }
      }
    });
    res.status(200).json({ count, rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// 5. Get 3 newest comments for a post
export const getNewestCommentsByPost = async (req, res) => {
    try {
        const { postId } = req.params;

        const comments = await Comment.findAll({
            where: { postId },
            order: [["createdAt", "DESC"]],
            limit: 3,
        });

        res.status(200).json(comments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 6. Get comment by PK with user and post info
export const getCommentDetailsById = async (req, res) => {
    try {
        const { id } = req.params;

        const comment = await Comment.findByPk(id, {
            include: [
                { model: User, attributes: ["id", "name"] },
                { model: Post, attributes: ["id", "title"] }
            ]
        });

        if (!comment) return res.status(404).json({ message: "Comment not found" });

        res.status(200).json(comment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
