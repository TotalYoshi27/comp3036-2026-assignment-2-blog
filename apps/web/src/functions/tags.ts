// import { posts, type Post } from "../components/data";
/*
export async function tags(posts: { tags: string; active: boolean }[]) {
  // TODO: Implement per specification
  return [];
}
*/
import { type Post } from "@repo/db/data";

export async function tags(posts: Post[]): Promise<string[]> {
  const allTags = posts
    .filter((post) => post.active) // keep this if you want only active posts
    .flatMap((post) =>
      post.tags.split(",").map((tag) => tag.trim())
    );

  return Array.from(new Set(allTags));
}
