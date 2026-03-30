/*
import { AppLayout } from "@/components/Layout/AppLayout";
import { Main } from "@/components/Main";
import { posts } from "@repo/db/data";
import { toUrlPath } from "@repo/utils/url";

export default async function Page({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  // Filter posts by category
  const filteredPosts = posts.filter(
    (post) => post.active && toUrlPath(post.category) === name
  );

  if (filteredPosts.length === 0) {
    return <p>0 Posts</p>;
  }

  return <Main posts={filteredPosts} />;
}
*/
import { AppLayout } from "@/components/Layout/AppLayout";
import { Main } from "@/components/Main";
import { posts } from "@repo/db/data";
import { toUrlPath } from "@repo/utils/url";

export default async function Page({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  // Filter posts by category
  const filteredPosts = posts.filter(
    (post) => post.active && toUrlPath(post.category) === name
  );

  if (filteredPosts.length === 0) {
    return <p>0 Posts</p>;
  }

  return <Main posts={filteredPosts} />;
}