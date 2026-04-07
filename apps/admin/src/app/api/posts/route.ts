/*
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

function getAuthToken(req: Request) {
  const cookieHeader = req.headers.get("cookie") || "";
  return cookieHeader
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith("auth_token="))
    ?.split("=")[1];
}

async function isAuth(req: Request) {
  return Boolean(getAuthToken(req));
}

// GET all posts
export async function GET(request: Request) {
  if (!(await isAuth(request))) {
    return new Response("Unauthorized", { status: 401 });
  }

  const posts = await prisma.post.findMany();
  return Response.json(posts);
}

// CREATE post
export async function POST(req: Request) {
  if (!(await isAuth(req))) {
    return new Response("Unauthorized", { status: 401 });
  }

  const body = await req.json();

  const { title, description, content, tags, image } = body;

  if (!title || !description || !content || !image) {
    return new Response("Missing fields", { status: 400 });
  }

  const newPost = await prisma.post.create({
    data: {
      title,
      description,
      content,
      tags,
      image,
      active: true,
    },
  });

  return Response.json(newPost);
}
*/