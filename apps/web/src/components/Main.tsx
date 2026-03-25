import type { Post } from "@repo/db/data";
import BlogList from "./Blog/List";

export function Main({
  posts,
  className,
}: {
  posts: Post[];
  className?: string;
}) {
  return (
    <main className={className}>
            {/* Header */}
      <h1 className="text-3xl font-bold mb-2">From the blog</h1>
      <p className="text-gray-500 mb-8">
        Learn how to grow your business with our expert advice.
      </p>

      {/* Blog list */}
      <BlogList posts={posts} />
    </main>
  );
}

/*

*/


