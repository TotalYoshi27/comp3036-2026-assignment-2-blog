// import { posts, type Post } from "../components/data";

export async function tags( posts: { tags: string; active: boolean }[]
): Promise<string[]> {
  const allTags = posts
    .filter((post) => post.active)
    .flatMap((post) =>
      post.tags.split(",").map((tag) => tag.trim())
    );

  // Remove duplicates
  const uniqueTags = Array.from(new Set(allTags));

  return uniqueTags;
}