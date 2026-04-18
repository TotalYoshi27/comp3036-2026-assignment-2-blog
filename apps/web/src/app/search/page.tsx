import { Main } from "@/components/Main";
import { posts, MockPost } from "@repo/db/data";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  const query = (q || "").toLowerCase();

  const filteredPosts: MockPost[] = posts.filter((post) => {
    if (!post.active) return false;

    return (
      post.title.toLowerCase().includes(query) ||
      post.description.toLowerCase().includes(query)
    );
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