import express from "express";
import { upload } from "../middleware/multer.middleware.js";
import {
  createPost,
  deletePost,
  getAllPost,
  getPostById,
} from "../controllers/post.controller.js";
import verifyJWT from "../middleware/auth.Middleware.js";
const postRouter = express.Router();

postRouter
  .route("/create-post")
  .post(verifyJWT, upload.single("postImage"), createPost);
postRouter.route("/delete-post/:postId").delete(verifyJWT, deletePost);
postRouter.route("/get-posts").get(getAllPost);
postRouter.route("/get-post/:postId").get(verifyJWT, getPostById);

export default postRouter;
