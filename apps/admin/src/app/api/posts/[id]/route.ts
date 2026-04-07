/*
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();
import { cookies } from "next/headers";

async function isAuth() {
  return (await cookies()).get("auth_token");
}

// GET single post
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  if (!(await isAuth())) {
    return new Response("Unauthorized", { status: 401 });
  }

  const post = await prisma.post.findUnique({
    where: { id: Number(params.id) },
  });

  return Response.json(post);
}

// UPDATE post
export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  if (!(await isAuth())) {
    return new Response("Unauthorized", { status: 401 });
  }

  const body = await req.json();

  const updated = await prisma.post.update({
    where: { id: Number(params.id) },
    data: body,
  });

  return Response.json(updated);
}
  */