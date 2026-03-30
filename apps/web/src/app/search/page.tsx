import { AppLayout } from "@/components/Layout/AppLayout";
import { Main } from "@/components/Main";
import { posts, Post } from "@repo/db/data";

/*
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const { q } = await searchParams;

    // Filter posts by query
    // Filter posts if q exists
    const filteredPosts: Post[] = posts.filter((post) => {
      if (!post.active) return false; // optional: only show active posts
      const query = q?.toLowerCase() || "";
      return (
        post.title.toLowerCase().includes(query) ||
        post.description.toLowerCase().includes(query)
      );
    });

  return (
    <AppLayout query={q}>
      <Main posts={filteredPosts} />
    </AppLayout>
  );
}
*/
/* - Best one so far
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const { q } = await searchParams;

  const query = q?.toLowerCase() || "";

  const filteredPosts: Post[] = posts.filter((post) => {
    if (!post.active) return false;

    return (
      post.title.toLowerCase().includes(query) ||
      post.description.toLowerCase().includes(query)
    );
  });

  if (filteredPosts.length === 0) {
    return <p>0 Posts</p>;
  }

  return (
    <AppLayout query={q}>
      <Main posts={filteredPosts} />
    </AppLayout>
  );
}
*/
/*
export default async function Page({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = (searchParams.q || "").toLowerCase();

  const filteredPosts: Post[] = posts.filter((post) => {
    if (!post.active) return false;

    return (
      post.title.toLowerCase().includes(query) ||
      post.description.toLowerCase().includes(query)
    );
  });

  return (
    <AppLayout query={searchParams.q}>
      {filteredPosts.length === 0 ? (
        <p>0 Posts</p>
      ) : (
        <Main posts={filteredPosts} />
      )}
    </AppLayout>
  );
}
*/
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  const query = (q || "").toLowerCase();

  const filteredPosts: Post[] = posts.filter((post) => {
    if (!post.active) return false;

    return (
      post.title.toLowerCase().includes(query) ||
      post.description.toLowerCase().includes(query)
    );
  });

  return (
    <AppLayout query={q}>
      {filteredPosts.length === 0 ? (
        <p>0 Posts</p>
      ) : (
        <Main posts={filteredPosts} />
      )}
    </AppLayout>
  );
}