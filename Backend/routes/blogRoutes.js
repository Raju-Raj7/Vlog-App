import express from "express";
import upload from "../middleware/multer.js";
import auth from "../middleware/auth.js";
import { addBlog, addComment, deleteBlogById, generateContent, getAllBlogs, getBlogById, getBlogComments, togglepublish } from "../controllers/blogController.js";

const blogRoutes = express.Router();


// Blog routes
blogRoutes.post("/add", upload.single('image'), auth, addBlog);
blogRoutes.get("/all", getAllBlogs);
blogRoutes.get("/:blogId", getBlogById);
blogRoutes.post("/delete", auth, deleteBlogById);
blogRoutes.post("/toggle-publish", auth, togglepublish);

blogRoutes.post("/add-comment", addComment);
blogRoutes.post("/comments", getBlogComments);

blogRoutes.post('/generate', auth, generateContent )

export default blogRoutes; 