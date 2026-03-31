import { Main } from "@/components/Main";
import { posts } from "@repo/db/data";
import { toUrlPath } from "@repo/utils/url";

export default async function Page({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  const filteredPosts = posts.filter(
    (post) => post.active && toUrlPath(post.category) === name
  );

  return filteredPosts.length === 0 ? (
    <p className="text-secondary">0 Posts</p>
  ) : (
    <Main posts={filteredPosts} />
  );
}