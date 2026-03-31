import { Main } from "@/components/Main";
import { posts } from "@repo/db/data";

export default function Page() {
  const activePosts = posts.filter((post) => post.active);

  return <Main posts={activePosts} />;
}