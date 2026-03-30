//import { AppLayout } from "@/components/Layout/AppLayout";
/*
import { posts } from "@repo/db/data";


export default async function Page({ params }: { params: { urlId: string } | Promise<{ urlId: string }> }) {
  // await in case it's a Promise
  const { urlId } = await params;

  const post = posts.find((p) => p.urlId === urlId);

  if (!post) {
    return <div>Article not found</div>;
  }

  return (
    <div className="max-w-3xl" data-test-id={`blog-post-${post.id}`}>
      <p className="text-gray-500 mb-4">
        {post.date.toDateString()} • {post.category}
      </p>

      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>

      <img src={post.imageUrl} className="w-full h-auto rounded mb-6" />

      <p className="text-gray-600 mb-6">
        #{post.tags.split(",").join(" #")}
      </p>

      <p className="text-gray-600 mb-7">
        {post.views} views ❤️ {post.likes}
      </p>

      <div className="prose">{post.content}</div>
    </div>
  );
}
*/

"use client";

import { posts } from "@repo/db/data";
import Link from "next/link";
import { useState, useEffect, use } from "react";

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
    <div data-test-id={`blog-post-${post.id}`} className="max-w-3xl">

      <h1 className="text-3xl font-bold mb-4">
        <Link href={`/post/${post.urlId}`}>{post.title}</Link>
      </h1>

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

      <p>{views} views</p>

      <button
        data-test-id="like-button"
        onClick={() => setLikes(likes + 1)}
      >
        {likes} likes
      </button>

      <div
        data-test-id="content-markdown"
        className="prose mt-6"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </div>
  );
}




/* - Works but skillpies test says it fails
"use client";

import { posts } from "@repo/db/data";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Page({ params }: { params: { urlId: string } }) {
  const post = posts.find((p) => p.urlId === params.urlId);

  if (!post) return <div>Article not found</div>;

  // Reactive state for likes and views
  const [likes, setLikes] = useState(post.likes);
  const [views, setViews] = useState(post.views);

  // Increment views once when page mounts
  useEffect(() => {
    setViews((v) => v + 1);
    post.views += 1; // optional: keeps in-memory count consistent
  }, []);

  return (
    <div data-test-id={`blog-post-${post.id}`} className="max-w-3xl">

      <h1 className="text-3xl font-bold mb-4">
        <Link href={`/post/${post.urlId}`}>{post.title}</Link>
      </h1>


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


      <p>{views} views</p>


      <button
        data-test-id="like-button"
        onClick={() => setLikes(likes + 1)}
      >
        {likes} likes
      </button>


      <div
        data-test-id="content-markdown"
        className="prose mt-6"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </div>
  );
}
*/
/* - This is the second best one so far
"use client";

import { posts } from "@repo/db/data";
import Link from "next/link";
//import ReactMarkdown from "react-markdown";
import { useState } from "react";

export default function Page({ params }: { params: { urlId: string } }) {
  const post = posts.find((p) => p.urlId === params.urlId);

  if (!post) {
    return <div>Article not found</div>;
  }

  // state for likes (toggle)
  const [likes, setLikes] = useState(post.likes);

  // increment views every render
  post.views += 1;

  return (
    <div data-test-id={`blog-post-${post.id}`} className="max-w-3xl">
      <Link href={`/post/${post.urlId}`} legacyBehavior>
        <a>
          <h1 className="text-3xl font-bold mb-4">
            {post.title}
          </h1>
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

      <button
        data-test-id="like-button"
        onClick={() => {
          post.likes += 1;
        }}
      >
        {post.likes} likes
      </button>


    </div>
  );
}
*/



/* Possibly use this in place of the above <div className="prose">
Just waiting for response if we can download extra packages like React-Markdown
      <div className="prose lg:prose-xl">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
*/