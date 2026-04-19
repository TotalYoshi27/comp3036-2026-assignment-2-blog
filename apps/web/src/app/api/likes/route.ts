import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  const formData = await request.formData();

  const postId = Number(formData.get("postId"));
  const action = formData.get("action");

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0] ??
    "unknown";

  if (action === "like") {
    try {
      await prisma.like.create({
        data: {
          postId,
          userIP: ip,
        },
      });
    } catch {
      // already liked → ignore
    }
  }

  if (action === "unlike") {
    try {
      await prisma.like.delete({
        where: {
          postId_userIP: {
            postId,
            userIP: ip,
          },
        },
      });
    } catch {
      // not liked → ignore
    }
  }

  // 🔥 IMPORTANT: ensures proper reload for Playwright
  return Response.redirect(request.headers.get("referer")!, 303);
}
