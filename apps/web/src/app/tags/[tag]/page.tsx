import { Main } from "@/components/Main";
import { posts } from "@repo/db/data";
import { toUrlPath } from "@repo/utils/url";

/*
export default async function Page({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;

  const filteredPosts = posts.filter((post) =>
    post.tags
      .split(",")
      .map((t) => toUrlPath(t))
      .includes(tag)
  );
  if (filteredPosts.length === 0) {
    return <p>No posts found for this tag.</p>;
}

return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        #{tag}
      </h1>

      <Main posts={filteredPosts} />
    </div>
  );
}
  */

/*
export default async function Page({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;

  const filteredPosts = posts.filter(
    (post) =>
      post.active &&
      post.tags
        .split(",")
        .map((t) => toUrlPath(t))
        .includes(tag)
  );

  if (filteredPosts.length === 0) {
    return <p>0 Posts</p>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        #{tag}
      </h1>

      <Main posts={filteredPosts} />
    </div>
  );
}
*/
/*
export default async function Page({
  params,
}: {
  params: { tag: string };
}) {
  const { tag } = params;

  const filteredPosts = posts.filter((post) =>
    post.tags
      .split(",")
      .map((t) => toUrlPath(t))
      .includes(tag)
  );

  if (filteredPosts.length === 0) {
    return <p>0 Posts</p>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">#{tag}</h1>
      <Main posts={filteredPosts} />
    </div>
  );
}
*/

export default async function Page({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const currentTag = tag.toLowerCase();

  const filteredPosts = posts.filter(
    (post) =>
      post.active &&
      post.tags
        .split(",")
        .map((t) => toUrlPath(t.trim()))
        .includes(currentTag)
  );

  if (filteredPosts.length === 0) {
    return <p>0 Posts</p>;
  }

  return (
    <div>
      <h1 className="text-sm text-gray-500 dark:text-white" title={`Tag / ${tag}`}>
        #{tag}
      </h1>
      <Main posts={filteredPosts} />
    </div>
  );
}

/* - Best one so far
export default async function Page({
  params,
}: {
  params: { tag: string };
}) {
  const { tag } = params;

  const filteredPosts = posts.filter(
    (post) =>
      post.active &&
      post.tags
        .split(",")
        .map((t) => toUrlPath(t))
        .includes(tag)
  );

  if (filteredPosts.length === 0) {
    return <p>0 Posts</p>;
  }

  return <Main posts={filteredPosts} />;
}
  */