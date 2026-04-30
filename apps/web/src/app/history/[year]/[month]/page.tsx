import { Main } from "@/components/Main";
import { posts } from "@repo/db/data";
import { prisma } from "@repo/db/prisma";

export default async function Page({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}) {
  const { year, month } = await params;

  const monthNum = parseInt(month, 10);

  const monthName = new Date(Number(year), monthNum - 1)
    .toLocaleString("en-US", { month: "long" });

  /*
  const filteredPosts = posts.filter((post) => {
    if (!post.active) return false;

    const postDate = new Date(post.date);
    const postYear = postDate.getFullYear().toString();
    const postMonth = (postDate.getMonth() + 1).toString();

    return postYear === year && postMonth === monthNum.toString();
  });
  */
  const filteredPosts = await prisma.post.findMany({
    where: {
      active: true,
      date: {
        gte: new Date(`${year}-${month}-01`),
        lt: new Date(`${year}-${Number(month) + 1}-01`),
      },
    },
  });

  return (
    <div className="space-y-6">
      <h1
        title={`History / ${monthName}, ${year}`}
        data-test-id="history-title"
        className="text-3xl font-bold text-primary"
      >
        History / {monthName}, {year}
      </h1>

      {filteredPosts.length === 0 ? (
        <p data-test-id="no-posts" className="text-secondary">
          0 Posts
        </p>
      ) : (
        <Main posts={filteredPosts} />
      )}
    </div>
  );
}