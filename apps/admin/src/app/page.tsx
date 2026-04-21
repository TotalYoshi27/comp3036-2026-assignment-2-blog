/*
import { cookies } from "next/headers";
import PostList from "./components/PostList";

export default async function Home() {
  // Check if user is logged in by looking for auth token cookie
  const loggedIn = (await cookies()).has("auth_token");

  if (!loggedIn) {
    return (
      <main>
        <h1 className="admin-title" style={{ fontSize: "40px" }}>Admin Login</h1>
        <p className="admin-title" style={{ fontSize: "20px" }}>Sign in to your account</p>

        <form action="/api/login" method="POST">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" />
          <button type="submit">Sign In</button>
        </form>
      </main>
    );
  }

  return (
    <main>
      <PostList />
    </main>
  );
}
*/
import { cookies } from "next/headers";
import { PrismaClient } from "@prisma/client";
import PostList from "./components/PostList";

const prisma = new PrismaClient();

export default async function Home() {
  const loggedIn = (await cookies()).has("auth_token");

  if (!loggedIn) {
    return (
      <main>
        <h1 className="admin-title" style={{ fontSize: "40px" }}>Admin Login</h1>
        <p className="admin-title" style={{ fontSize: "20px" }}>Sign in to your account</p>

        <form action="/api/login" method="POST">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" />
          <button type="submit">Sign In</button>
        </form>
      </main>
    );
  }

  // ✅ FETCH FROM DATABASE
  const posts = await prisma.post.findMany({
    orderBy: { id: "asc" },
  });

  return (
    <main>
      <PostList posts={posts} />
    </main>
  );
}
