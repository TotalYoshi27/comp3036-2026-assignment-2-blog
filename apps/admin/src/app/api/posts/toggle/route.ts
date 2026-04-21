import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const { id } = await req.json();

  const post = await prisma.post.findUnique({
    where: { id },
  });

  if (!post) {
    return new Response("Post not found", { status: 404 });
  }

  const updated = await prisma.post.update({
    where: { id },
    data: {
      active: !post.active,
    },
  });

  return Response.json(updated);
}
