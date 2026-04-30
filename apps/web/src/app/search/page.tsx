import { Main } from "@/components/Main";
import { posts, Post } from "@repo/db/data";
import { prisma } from "@repo/db/prisma";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  const query = (q || "").toLowerCase();

  const filteredPosts = await prisma.post.findMany({
    where: {
      active: true,
      OR: [
        { title: { contains: query } },
        { description: { contains: query } },
      ],
    },
  });

  return (
    <div className="space-y-6">
      {q && (
        <h1 className="text-2xl font-semibold text-primary">
          Results for "{q}"
        </h1>
      )}

      {filteredPosts.length === 0 ? (
        <p className="text-secondary">0 Posts</p>
      ) : (
        <Main posts={filteredPosts} />
      )}
    </div>
  );
}