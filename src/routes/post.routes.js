// routes/post.routes.js
import express from "express";
import { createPost, getPosts } from "../controllers/post_controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";

const router = express.Router();

router.post("/", verifyToken, upload.single("image"), createPost);
router.get("/", getPosts);

export default router;