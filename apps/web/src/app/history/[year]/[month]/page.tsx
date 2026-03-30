// import { AppLayout } from "@/components/Layout/AppLayout";
import { Main } from "@/components/Main";
import { posts } from "@repo/db/data";


/*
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
  */
/* - Best one so far
export default async function Page({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}) {
  const { year, month } = await params;

  const filteredPosts = posts.filter((post) => {
    if (!post.active) return false;

    const postDate = new Date(post.date);
    const postYear = postDate.getFullYear().toString();
    const postMonth = (postDate.getMonth() + 1).toString();

    return postYear === year && postMonth === month;
  });

  if (filteredPosts.length === 0) {
    return <p>0 Posts</p>;
  }

  return <Main posts={filteredPosts} />;
}
*/
export default async function Page({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}) {
  const { year, month } = await params;

  const monthNum = parseInt(month, 10);

  const monthName = new Date(Number(year), monthNum - 1)
    .toLocaleString("en-US", { month: "long" });

  const filteredPosts = posts.filter((post) => {
    if (!post.active) return false;

    const postDate = new Date(post.date);
    const postYear = postDate.getFullYear().toString();
    const postMonth = (postDate.getMonth() + 1).toString();

    return postYear === year && postMonth === monthNum.toString();
  });

  return (
    <div>
      <h1
        title={`History / ${monthName}, ${year}`}
        data-test-id="history-title"
        className="text-3xl font-bold mb-6"
      >
        History / {monthName}, {year}
      </h1>

      {filteredPosts.length === 0 ? (
        <p data-test-id="no-posts">0 Posts</p>
      ) : (
        <Main posts={filteredPosts} />
      )}
    </div>
  );
}


/*
export default async function Page({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}) {
  const { year, month } = await params;

  const filteredPosts = posts.filter((post) => {
    if (!post.active) return false;

    const postDate = new Date(post.date);
    const postYear = postDate.getFullYear().toString();
    const postMonth = (postDate.getMonth() + 1).toString();

    return postYear === year && postMonth === month;
  });

  if (filteredPosts.length === 0) {
    return <p>0 Posts</p>;
  }

  return <Main posts={filteredPosts} />;
}
*/