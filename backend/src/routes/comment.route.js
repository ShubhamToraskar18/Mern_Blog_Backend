import express from "express";
import {
  createComment,
  deleteComment,
  getCommentsByPost,
} from "../controllers/comment.controller.js";
import verifyJWT from "../middleware/auth.Middleware.js";

const commentrouter = express.Router();

commentrouter.route("/create-comment").post(verifyJWT, createComment);

commentrouter.get("/get-post-comments/:postId", getCommentsByPost);

commentrouter.delete("/delete-comment/:commentId", verifyJWT, deleteComment);

export default commentrouter;
