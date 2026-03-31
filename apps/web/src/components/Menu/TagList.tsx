import { type Post } from "@repo/db/data";
import { tags } from "../../functions/tags";
import { LinkList } from "./LinkList";
import Link from "next/link";
import { toUrlPath } from "@repo/utils/url";

export async function TagList({
  selectedTag,
  posts,
}: {
  selectedTag?: string;
  posts: Post[];
}) {
  const postTags = await tags(posts); // returns ["Back-End", "Front-End", ...] 

  return (
    <LinkList title="Tags">
      <ul className="text-gray-500 hover:text-gray-700 dark:text-white space-y-2"> 
        {postTags.map((tag) => {
          const count = posts.filter(
            (post) =>
              post.active &&
              post.tags
                .split(",")
                .map((t) => t.trim())
                .includes(tag)
          ).length;

          return (
            <li key={tag}>
              <Link
                href={`/tags/${toUrlPath(tag)}`}
                title={`Tag / ${tag}`}
                className={
                  selectedTag === tag
                    ? "font-bold text-blue-500"
                    : "hover:underline"
                }
              >
                #{tag}{" "}
                <span data-test-id="post-count">{count}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </LinkList>
  );
}