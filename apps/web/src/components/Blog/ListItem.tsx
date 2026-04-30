// import type { MockPost } from "@repo/db/data";
import type { Post } from "@prisma/client";

import Link from "next/link";

import type { Prisma } from "@prisma/client";

type PostWithLikes = Prisma.PostGetPayload<{
  include: { _count: { select: { likes: true } } };
}>;

export function BlogListItem({ post }: { post: PostWithLikes }) {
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
      <p>{post._count.likes} likes</p>
    </article>
  );
}
