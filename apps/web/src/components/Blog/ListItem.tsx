import type { MockPost } from "@repo/db/data";
/*
export function BlogListItem({ post }: { post: Post }) {
  return (
    <article
      key={post.id}
      className="flex flex-row gap-8"
      data-test-id={`blog-post-${post.id}`}
    >
      List Item
    </article>
  );
}
*/

import Link from "next/link";

export function BlogListItem({ post }: { post: MockPost }) {
  return (
    <article data-test-id={`blog-post-${post.id}`}>
      <Link href={`/post/${post.urlId}`}>
        {post.title}
      </Link>

      <p>{post.category}</p>

      <p>
        {post.tags.split(",").map((tag) => (
          <span key={tag}>#{tag}</span>
        ))}
      </p>

      <p>
        {post.date.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}
      </p>

      <p>{post.views} views</p>
      <p>{post.likes} likes</p>
    </article>
  );
}
