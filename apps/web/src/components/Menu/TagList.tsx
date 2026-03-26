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
  const postTags = await tags(posts);

  return (
    <LinkList title="Tags">
      <ul className="space-y-2">
        {postTags.map((tag) => (
          <li key={tag}>
            <Link
              href={`/tag/${toUrlPath(tag)}`}
              className={
                selectedTag === tag
                  ? "font-bold text-blue-500"
                  : "text-gray-600 hover:underline"
              }
            >
              #{tag}
            </Link>
          </li>
        ))}
      </ul>
    </LinkList>
  );

}
