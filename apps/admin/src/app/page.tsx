import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { env } from "@repo/env/admin";
import { prisma } from "@repo/db/prisma";
import PostList from "./components/PostList";

export default async function Home() {
  const token = (await cookies()).get("auth_token")?.value;

  let loggedIn = false;

  try {
    if (token) {
      jwt.verify(token, env.JWT_SECRET);
      loggedIn = true;
    }
  } catch {
    loggedIn = false;
  }

  if (!loggedIn) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
          
          <h1 className="admin-title text-3xl mb-2 text-center">
            Admin Login
          </h1>

          <p className="text-center text-gray-600 mb-6">
            Sign in to your account
          </p>

          <form action="/api/auth" method="POST" className="space-y-4">
            <div className="flex flex-col">
              <label htmlFor="password" className="mb-1 font-medium">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                className="admin-input"
                placeholder="Enter password"
              />
            </div>

            <button type="submit" className="admin-btn w-full">
              Sign In
            </button>
          </form>
        </div>
      </main>
    );
  }

  // Fetch from database
  const posts = await prisma.post.findMany({
    orderBy: { id: "asc" },
  });

  return <PostList posts={posts} />;
}