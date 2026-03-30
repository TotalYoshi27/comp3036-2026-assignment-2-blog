import type { Post } from "@repo/db/data";
import Link from "next/link";
/*
export function BlogList({ posts }: { posts: Post[] }) {
  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <div
          key={post.id}
          className="flex gap-6 border rounded-lg p-4 hover:shadow"
        >

          <img
            src={post.imageUrl}
            className="w-48 h-32 object-cover rounded"
          />


          <div className="flex-1">
            <p className="text-sm text-gray-500">
              {post.date.toDateString()} • {post.category}
            </p>


            <Link href={`/post/${post.urlId}`}>
              <h2 className="text-xl font-semibold hover:underline">
                {post.title}
              </h2>
            </Link>


            <p className="text-gray-600 mt-2">
              {post.description}
            </p>

            <div className="flex justify-between mt-4 text-sm text-gray-500">

              <span>
                #{post.tags.split(",").join(" #")}
              </span>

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
*/

type BlogListProps = {
  posts: Post[];
};

export default function BlogList({ posts }: BlogListProps) {
  return (
    <div>
      {posts.map((post) => (
        <article
          key={post.id}
          data-test-id={`blog-post-${post.id}`}
        >
          <Link href={`/post/${post.urlId}`} legacyBehavior>
            <a>
              <h2 className="text-xl font-semibold hover:underline">
                {post.title}
              </h2>
            </a>
          </Link>

          <p>{post.category}</p>

          <p>
            {post.tags.split(",").map((tag) => (
              <span key={tag}>#{tag} </span>
            ))}
          </p>

          <p>
            {post.date.toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>

          <p>{post.views} views</p>
          <p>{post.likes} likes</p>
        </article>
      ))}
    </div>
  );
}