import { Main } from "@/components/Main";
import { toUrlPath } from "@repo/utils/url";
import { prisma } from "@repo/db/prisma";

export default async function Page({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  const posts = await prisma.post.findMany({
    where: { active: true },
    include: {
      _count: {
        select: { likes: true },
      },
    },
  });

  const filteredPosts = posts.filter(
    (post) => toUrlPath(post.category) === name
  );

  return filteredPosts.length === 0 ? (
    <p className="text-secondary">0 Posts</p>
  ) : (
    <Main posts={filteredPosts} />
  );
}