import { ApiError } from "../utils/apiError.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import Post from "../models/post.model.js";
import { ApiResponse } from "../utils/apiResponse.js";

const createPost = async (req, res) => {
  //logic
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      throw new ApiError(400, "All fields are requried");
    }

    const postImagePath = req.file?.path;
    if (!postImagePath) {
      throw new ApiError(400, "post image not found");
    }

    const postImage = await uploadOnCloudinary(postImagePath);
    if (!postImage) {
      throw new ApiError(400, "post image from cloudinary not found");
    }

    const slug = req.body.title
      .split(" ")
      .join("-")
      .toLowerCase()
      .replace(/[^a-zA-Z0-9-]/g, "");

    const post = await Post.create({
      title,
      content,
      postImage: postImage.url,
      userId: req.user._id,
      slug,
    });
    if (!post) {
      throw new ApiError(400, "Post creation process failed");
    }
    return res
      .status(200)
      .json(new ApiResponse(200, post, "post created successfully"));
  } catch (error) {
    throw new ApiError(400, error.message);
  }
};
const deletePost = async (req, res) => {
  //logic
  try {
    const postId = req.params.postId;
    if (!postId) {
      throw new ApiError(400, "PostId not found");
    }

    const post = await Post.findById(postId);
    if (!post) {
      throw new ApiError(400, "Post not found");
    }

    if (post.userId.toString() !== req.user?._id.toString()) {
      throw new ApiError(400, "You are not allowed to delete post");
    }

    await Post.findByIdAndDelete(postId);
    return res
      .status(200)
      .json(new ApiResponse(200, {}, "Post deleted successfully"));
  } catch (error) {
    throw new ApiError(400, error.message);
  }
};
const getAllPost = async (req, res) => {
  //logic
  try {
    const startIndex = parseInt(req.query.startIndex) || 0;
    const limit = parseInt(req.query.limit) || 9;
    const sortDirection = req.query.order === "asc" ? 1 : -1;

    const allPost = await Post.find()
      .sort({ updatedAt: sortDirection })
      .skip(startIndex)
      .limit(limit);

    if (!allPost) {
      throw new ApiError(400, "Post not found");
    }

    const totalPost = await Post.countDocuments();

    return res.status(200).json(
      new ApiResponse(
        200,
        {
          allPost,
          totalPost,
        },
        "Post are fetched successfully"
      )
    );
  } catch (error) {
    throw new ApiError(400, error.message);
  }
};
const getPostById = async (req, res) => {
  //logic
  try {
    const postId = req.params.postId;
    if (!postId) {
      throw new ApiError(400, "PostId not found");
    }

    const post = await Post.findById(postId);
    if (!post) {
      throw new ApiError(400, "Post not found");
    }

    return res
      .status(200)
      .json(
        new ApiResponse(200, post, "required post is fetched successfully")
      );
  } catch (error) {
    throw new ApiError(400, error.message);
  }
};

export { createPost, deletePost, getAllPost, getPostById };
