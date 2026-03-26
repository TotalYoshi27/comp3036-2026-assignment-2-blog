import { AppLayout } from "@/components/Layout/AppLayout";
import { Main } from "@/components/Main";
import { posts } from "@repo/db/data";

/*
export default async function Page({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}) {
  return (
    <AppLayout>
      <Main posts={[]} />
    </AppLayout>
  );
}
*/
export default async function Page({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}) {
  const { year, month } = await params;

  const filteredPosts = posts.filter((post) => {
    const postDate = new Date(post.date);

    const postYear = postDate.getFullYear().toString();
    const postMonth = (postDate.getMonth() + 1)
      .toString()
      .padStart(2, "0"); // ensures "04" not "4"

    return postYear === year && postMonth === month;
  });

  if (filteredPosts.length === 0) {
    return <p>No posts found for {month}/{year}</p>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        {month}/{year}
      </h1>

      <Main posts={filteredPosts} />
    </div>
  );
}