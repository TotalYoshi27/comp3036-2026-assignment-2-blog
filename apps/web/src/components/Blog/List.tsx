import type { Post } from "@repo/db/data";
import Link from "next/link";

export function BlogList({ posts }: { posts: Post[] }) {
  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <div
          key={post.id}
          className="flex gap-6 border rounded-lg p-4 hover:shadow"
        >
          {/* Image */}
          <img
            src={post.imageUrl}
            className="w-48 h-32 object-cover rounded"
          />

          {/* Date */}
          <div className="flex-1">
            <p className="text-sm text-gray-500">
              {post.date.toDateString()} • {post.category}
            </p>

            {/* Title */}
            <Link href={`/post/${post.urlId}`}>
              <h2 className="text-xl font-semibold hover:underline">
                {post.title}
              </h2>
            </Link>

            {/* Short Description */}
            <p className="text-gray-600 mt-2">
              {post.description}
            </p>

            <div className="flex justify-between mt-4 text-sm text-gray-500">
              {/* Tags */}
              <span>
                #{post.tags.split(",").join(" #")}
              </span>
              {/* Views and Likes*/}
              <span>
                {post.views} views ❤️ {post.likes}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BlogList;
