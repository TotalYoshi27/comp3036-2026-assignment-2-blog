import { AppLayout } from "@/components/Layout/AppLayout";
import { posts } from "@repo/db/data";

export default async function Page({
  params,
}: {
  params: Promise<{ urlId: string }>;
}) {
  const { urlId } = await params;

  const post = posts.find((p) => p.urlId === urlId);
  if (!post) {
    return <div>Article not found</div>;
  }

  return (
    <div className="max-w-3xl">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-4">
        {post.title}
      </h1>

      {/* Image */}
      <img
        src={post.imageUrl}
        className="w-full h-auto rounded mb-6"
      />

      {/* Meta */}
      <p className="text-gray-500 mb-4">
        {post.date.toDateString()} • {post.category}
      </p>

      <div className="prose">
        {post.content}
      </div>
    </div>
  );
}
