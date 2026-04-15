import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // Parase request body - get raw text (JSON data) from frontend to create post object.
  const body = await request.json();
  const { title, description, content, tags, imageUrl, category } = body;

  if (!title || !description || !content || !imageUrl) {
    return new NextResponse("Missing fields", { status: 400 });
  }

  // Update post with new data
  const updatedPost = await prisma.post.update({
    where: { id: Number(id) },
    data: { title, description, content, tags: tags || "", imageUrl, category },
  });

  return NextResponse.json(updatedPost);
}