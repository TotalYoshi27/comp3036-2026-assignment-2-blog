import { Main } from "@/components/Main";
import { posts } from "@repo/db/data";
import { toUrlPath } from "@repo/utils/url";
import { prisma } from "@repo/db/prisma";

export default async function Page({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  /*
  const filteredPosts = posts.filter(
    (post) => post.active && toUrlPath(post.category) === name
  );
  */
  const filteredPosts = await prisma.post.findMany({
    where: {
      active: true,
      category: {
        equals: name, // or handle slug conversion if needed
      },
    },
  });

  return filteredPosts.length === 0 ? (
    <p className="text-secondary">0 Posts</p>
  ) : (
    <Main posts={filteredPosts} />
  );
}