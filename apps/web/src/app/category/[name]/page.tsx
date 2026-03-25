import { AppLayout } from "@/components/Layout/AppLayout";
import { Main } from "@/components/Main";
import { posts } from "@repo/db/data";

export default async function Page({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  // Filter posts by category
  const filteredPosts = posts.filter(
    (post) => post.category.toLowerCase() === name.toLowerCase()
  );

  return <Main posts={filteredPosts} />;
}
