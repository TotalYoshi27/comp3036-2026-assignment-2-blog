import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const body = await request.json();
  const { title, description, content, tags, imageUrl } = body;

  if (!title || !description || !content || !imageUrl) {
    return new NextResponse("Missing fields", { status: 400 });
  }

  const updatedPost = await prisma.post.update({
    where: { id: Number(id) },
    data: { title, description, content, tags: tags || "", imageUrl },
  });

  return NextResponse.json(updatedPost);
}