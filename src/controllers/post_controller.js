// controllers/post.controller.js
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createPost = async (req, res) => {
  const { title, content } = req.body;

  const post = await prisma.post.create({
    data: {
      title,
      content,
      imageUrl: req.file?.filename,
      userId: req.user.id,
    },
  });

  res.json(post);
};

export const getPosts = async (req, res) => {
  const posts = await prisma.post.findMany({
    include: { user: true },
  });

  res.json(posts);
};