// import type { MockPost } from "@repo/db/data";
import type { Post } from "@prisma/client";
import { marked } from "marked";

export async function BlogDetail({ post }: { post: Post }) {
  const content = await marked.parse(post.content);

  return <article data-test-id={`blog-post-${post.id}`}>Detail</article>;
}
