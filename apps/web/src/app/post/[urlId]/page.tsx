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
      {/* Meta */}
      <p className="text-gray-500 mb-4">
        {post.date.toDateString()} • {post.category}
      </p>

      {/* Title */}
      <h1 className="text-3xl font-bold mb-4">
        {post.title}
      </h1>

      {/* Image */}
      <img
        src={post.imageUrl}
        className="w-full h-auto rounded mb-6"
      />

      <p className="text-gray-600 mb-6">
        {/* Tags */}
        #{post.tags.split(",").join(" #")}
      </p>

      <p className="text-gray-600 mb-7">
        {/* Views and Likes*/}
        {post.views} views ❤️ {post.likes}
      </p>

      <div className="prose">
        {post.content}
      </div>
    </div>
  );
}
/* Possibly use this in place of the above <div className="prose">
Just waiting for response if we can download extra packages like React-Markdown
      <div className="prose lg:prose-xl">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
*/