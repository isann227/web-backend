// middleware/auth.middleware.js
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({ message: "Unauthorized" });

  const token = authHeader.split(" ")[1];

  // ❗ cek blacklist
  const blacklisted = await prisma.blacklistToken.findUnique({
    where: { token },
  });

  if (blacklisted)
    return res.status(401).json({ message: "Token expired (logout)" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    req.token = token;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};