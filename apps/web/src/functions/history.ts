export function history(posts: { date: Date; active: boolean }[]): string[] {
  // Implement per specification
  // Return the ordered list of "month, year" strings sorted from most recent to oldes
  // consider only active posts

  // Step 1: filter active posts
  const activePosts = posts.filter((post) => post.active);

  // Step 2: sort posts by date (newest first)
  const sorted = activePosts.sort(
    (a, b) => b.date.getTime() - a.date.getTime()
  );

  // Step 3: format "Month Year"
  const formatted = sorted.map((post) => {
    const date = new Date(post.date);

    return date.toLocaleString("en-AU", {
      month: "long",
      year: "numeric",
    }); // e.g. "December 2024"
  });

  // Step 4: remove duplicates while keeping order
  const unique = Array.from(new Set(formatted));

  return unique;
}
