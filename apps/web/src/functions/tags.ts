export async function tags(posts: { tags: string; active: boolean }[]) {
  const map = new Map<string, number>();

  posts
    .filter((p) => p.active)
    .forEach((post) => {
      post.tags.split(",").forEach((tag) => {
        const t = tag.trim();
        map.set(t, (map.get(t) || 0) + 1);
      });
    });

  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

