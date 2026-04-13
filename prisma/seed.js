import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  // hash password
  const hashedPassword = await bcrypt.hash("123456", 10);

  // create user
  const user = await prisma.user.create({
    data: {
      name: "Admin",
      email: "admin@mail.com",
      password: hashedPassword,
    },
  });

  console.log("User created:", user);

  // optional: buat sample post
  await prisma.post.create({
    data: {
      title: "Post pertama",
      content: "Ini dokumentasi pertama saya 🚀",
      userId: user.id,
    },
  });

  console.log("Post created");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });