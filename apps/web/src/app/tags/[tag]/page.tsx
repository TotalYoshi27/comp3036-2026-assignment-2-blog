import { Main } from "@/components/Main";
import { posts } from "@repo/db/data";
import { toUrlPath } from "@repo/utils/url";
import { prisma } from "@repo/db/prisma";

export default async function Page({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  /*
  const filteredPosts = posts.filter(
    (post) =>
      post.active &&
      post.tags
        .split(",")
        .map((t) => toUrlPath(t.trim()))
        .includes(tag)
  );
  */
 const posts = await prisma.post.findMany({
    where: { active: true },
    include: {
      _count: {
        select: { likes: true },
      },
    },
  });

  const filteredPosts = posts.filter((post) =>
    (post.tags ?? "")
      .split(",")
      .map((t) => toUrlPath(t.trim()))
      .includes(tag)
  );


  return (
    <div className="space-y-6">
      <h1
        className="text-2xl font-semibold text-primary"
        title={`Tag / ${tag}`}
      >
        #{tag}
      </h1>

      {filteredPosts.length === 0 ? (
        <p className="text-secondary">0 Posts</p>
      ) : (
        <Main posts={filteredPosts} />
      )}
    </div>
  );
}