import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// simple slug function
function generateUrlId(title: string) {
  return title
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")       // spaces → dashes
    .replace(/[^\w-]+/g, "");   // remove non-word chars
}
export async function POST(req: Request) {
  const body = await req.json();
  const { title, description, content, tags, imageUrl, category } = body;

  if (!title || !description || !content || !imageUrl) {
    return new Response("Missing fields", { status: 400 });
  }

  let urlId = generateUrlId(title);

  // Ensure unique url
  while (await prisma.post.findUnique({ where: { urlId } })) {
    urlId = generateUrlId(title);
  }

  const post = await prisma.post.create({
    data: {
      title,
      description,
      content,
      tags: tags || "",
      imageUrl,
      category: category ?? "", 
      urlId,
      active: true,
    },
  });

  return Response.json(post);
}