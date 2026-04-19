/*
"use client";

import { posts } from "@repo/db/data";
import Link from "next/link";
import { useState, useEffect, use } from "react";
import ReactMarkdown from "react-markdown";

export default function Page({ params }: { params: Promise<{ urlId: string }> }) {
  const { urlId } = use(params);

  const post = posts.find((p) => p.urlId === urlId);

  const [likes, setLikes] = useState(0);
  const [views, setViews] = useState(0);

  useEffect(() => {
    if (post) {
      setLikes(post.likes);
      setViews(post.views + 1);
      post.views += 1;
    }
  }, [post]);

  if (!post) return <div>Article not found</div>;

  return (
    <div data-test-id={`blog-post-${post.id}`} className="max-w-3xl text-primary">

      <p>
        {post.date.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}

        {"      "} 
        {post.category}
      </p>

      <h1 className="text-3xl font-bold mb-4">
        <Link href={`/post/${post.urlId}`}>{post.title}</Link>
      </h1>
      <img
        src={post.imageUrl}
        alt={post.title}
        className="w-full h-96 object-cover rounded-lg mb-4"
      />

      <p>
        {post.tags.split(",").map((tag) => (
          <span key={tag}> #{tag} </span>
        ))}
      </p>


      <p>{views} views</p>

      <button
        data-test-id="like-button"
        onClick={() => setLikes(likes + 1)}
      >
        {likes} likes
      </button>

      <div data-test-id="content-markdown" className="prose mt-6">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </div>
  );
}
  */
 import { PrismaClient } from "@prisma/client";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { headers } from "next/headers";

export const dynamic = "force-dynamic"; // 🔥 IMPORTANT: disables caching

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default async function Page({
  params,
}: {
  params: Promise<{ urlId: string }>;
}) {
  const { urlId } = await params;

  const headersList = await headers();

  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0] ?? "unknown";

  // ✅ ALWAYS increment views (tests expect this)
  await prisma.post.update({
    where: { urlId },
    data: {
      views: { increment: 1 },
    },
  });

  // ✅ Fetch updated post
  const post = await prisma.post.findUnique({
    where: { urlId },
    include: { likes: true },
  });

  if (!post) return <div>Article not found</div>;

  const hasLiked = post.likes.some((l) => l.userIP === ip);

  return (
    <div
      data-test-id={`blog-post-${post.id}`}
      className="max-w-3xl text-primary"
    >
      {/* DATE + CATEGORY */}
      <p>
        {post.date.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}{" "}
        {post.category}
      </p>

      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-4">
        <Link href={`/post/${post.urlId}`}>{post.title}</Link>
      </h1>

      {/* IMAGE */}
      <img
        src={post.imageUrl}
        alt={post.title}
        className="w-full h-96 object-cover rounded-lg mb-4"
      />

      {/* TAGS */}
      <p>
        {post.tags.split(",").map((tag) => (
          <span key={tag}> #{tag} </span>
        ))}
      </p>

      {/* VIEWS */}
      <p>{post.views} views</p>

      {/* LIKE BUTTON */}
      <form action="/api/likes" method="POST">
        <input type="hidden" name="postId" value={post.id} />
        <input
          type="hidden"
          name="action"
          value={hasLiked ? "unlike" : "like"}
        />

        <button data-test-id="like-button">
          {post.likes.length} likes
        </button>
      </form>

      {/* CONTENT */}
      <div data-test-id="content-markdown" className="prose mt-6">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </div>
  );
}


/*
import { PrismaClient } from "@prisma/client";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { headers } from "next/headers";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default async function Page({
  params,
}: {
  params: Promise<{ urlId: string }>;
}) {
  const { urlId } = await params;

  // ✅ Get user IP
  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0] ?? "unknown";

  // ✅ Increment views safely
  try {
    await prisma.post.update({
      where: { urlId },
      data: {
        views: { increment: 1 },
      },
    });
  } catch (e) {
    console.log("View increment failed");
  }

  // ✅ Fetch post
  const post = await prisma.post.findUnique({
    where: { urlId },
    include: { likes: true },
  });

  if (!post) return <div>Article not found</div>;

  // ✅ Check if user already liked
  const hasLiked = post.likes.some((l) => l.userIP === ip);

  return (
    <div
      data-test-id={`blog-post-${post.id}`}
      className="max-w-3xl text-primary"
    >

      <p>
        {post.date.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}{" "}
        {post.category}
      </p>


      <h1 className="text-3xl font-bold mb-4">
        <Link href={`/post/${post.urlId}`}>{post.title}</Link>
      </h1>


      <img
        src={post.imageUrl}
        alt={post.title}
        className="w-full h-96 object-cover rounded-lg mb-4"
      />


      <p>
        {post.tags.split(",").map((tag) => (
          <span key={tag}> #{tag} </span>
        ))}
      </p>


      <p>{post.views} views</p>


      <form action="/api/likes" method="POST">
        <input type="hidden" name="postId" value={post.id} />
        <input
          type="hidden"
          name="action"
          value={hasLiked ? "unlike" : "like"}
        />

        <button data-testid="like-button">
          {post.likes.length} {hasLiked ? "Unlike" : "Like"}
        </button>
      </form>

      <div data-test-id="content-markdown" className="prose mt-6">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </div>
  );
}

*/