/*
import { cookies } from "next/headers";
import { posts } from "@repo/db/data";
import PostForm from "../../components/PostForm";

export default async function PostPage({
  params,
}: {
  params: Promise<{ urlId: string }>;
}) {
  const { urlId } = await params;
  
  // Check if user is logged in by looking for auth token cookie
  const loggedIn = (await cookies()).has("auth_token");

  if (!loggedIn) {
    return (
      <main>
        <h1>Admin Login</h1>
        <p>Sign in to your account</p>

        <form action="/api/login" method="POST">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" />
          <button type="submit">Sign In</button>
        </form>
      </main>
    );
  }

  // Find the post by urlId
  const post = posts.find((p) => p.urlId === urlId);

  if (!post) {
    return <main>Post not found</main>;
  }

  // Render Update Screen
  return (
    <main>
      <h1 className="admin-title" style={{ fontSize: "40px" }}>
        Edit Post
      </h1>

      <PostForm
        action={`/api/posts/${post.id}`}
        initialData={{
          title: post.title,
          description: post.description,
          content: post.content,
          tags: post.tags,
          imageUrl: post.imageUrl,
          category: post.category,
        }}
      />
    </main>
  );
}
*/

import { cookies } from "next/headers";
import { PrismaClient } from "@prisma/client";
import PostForm from "../../components/PostForm";

const prisma = new PrismaClient();

export default async function PostPage({
  params,
}: {
  params: Promise<{ urlId: string }>;
}) {
  const { urlId } = await params;

  const loggedIn = (await cookies()).has("auth_token");

  if (!loggedIn) {
    return (
      <main>
        <h1>Admin Login</h1>
        <p>Sign in to your account</p>

        <form action="/api/login" method="POST">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" />
          <button type="submit">Sign In</button>
        </form>
      </main>
    );
  }

  const post = await prisma.post.findUnique({
    where: { urlId },
  });

  if (!post) {
    return <main>Post not found</main>;
  }

  return (
    <main>
      <h1 className="admin-title" style={{ fontSize: "40px" }}>
        Edit Post
      </h1>

      <PostForm
        action={`/api/posts/${post.id}`}
        initialData={{
          title: post.title,
          description: post.description,
          content: post.content,
          tags: post.tags ?? "",
          imageUrl: post.imageUrl,
          category: post.category,
        }}
      />
    </main>
  );
}