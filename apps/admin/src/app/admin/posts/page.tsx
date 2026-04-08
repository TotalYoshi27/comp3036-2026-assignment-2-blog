/*
import { isLoggedIn } from "../../../utils/auth";
import { redirect } from "next/dist/client/components/navigation";
import Link from "next/link";
import { posts } from "@repo/db/data";

export default async function PostsPage() {
  const loggedIn = await isLoggedIn();

  if (!loggedIn) {
    redirect("/admin/login");
  }

  return (
    <main>
      <h1>Admin Dashboard</h1>


      <form action="/api/logout" method="POST">
        <button type="submit">Logout</button>
      </form>


      <Link href="/admin/posts/create">
        <button>Create Post</button>
      </Link>


      <ul>
        {posts.map((p) => (
          <li key={p.id}>
            <Link href={`/admin/posts/${p.id}`}>
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
*/

/* - Best one so far
import { isLoggedIn } from "../../../utils/auth";
//import { redirect } from "next/navigation";
import { redirect } from "next/dist/client/components/navigation";
import Link from "next/link";
import { posts } from "@repo/db/data";
//import ToggleButton from "./toggleButton";


type SearchParams = {
  query?: string;
  tag?: string;
  active?: string;
  sort?: string;
};

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const loggedIn = await isLoggedIn();
  if (!loggedIn) {
    redirect("/admin/login");
  }

  let filtered = [...posts];

  // 🔍 FILTER: title OR content
  if (params.query) {
    const q = params.query.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q)
    );
  }

  // 🏷 FILTER: tags
  if (params.tag) {
    filtered = filtered.filter((p) =>
      p.tags?.toLowerCase().includes(params.tag!.toLowerCase())
    );
  }

  // 👁 FILTER: active / inactive
  if (params.active === "true") {
    filtered = filtered.filter((p) => p.active === true);
  } else if (params.active === "false") {
    filtered = filtered.filter((p) => p.active === false);
  }

  // 🔃 SORTING
  if (params.sort === "title_asc") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else if (params.sort === "title_desc") {
    filtered.sort((a, b) => b.title.localeCompare(a.title));
  } else if (params.sort === "date_asc") {
    filtered.sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  } else if (params.sort === "date_desc") {
    filtered.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  return (
   <main className="p-8 font-sans">

      <h1 className="admin-title" style={{ fontSize: "40px" }}>
        Admin Dashboard
      </h1>


      <form action="/api/logout" method="POST" className="mb-4">
        <button type="submit" className="admin-btn" style={{ fontSize: "25px" }}>
          Logout
        </button>
      </form>


      <Link href="/admin/posts/create">
        <button className="admin-btn mb-6" style={{ fontSize: "25px" }}>Create Post</button>
      </Link>


      <form method="GET" className="flex flex-wrap gap-2 mb-6">
        <input name="query" placeholder="Search title/content" className="admin-input flex-1 min-w-[150px]" />
        <input name="tag" placeholder="Filter by tag" className="admin-input flex-1 min-w-[120px]" />
        <select name="active" className="admin-input">
          <option value="">All</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
        <select name="sort" className="admin-input">
          <option value="">Sort</option>
          <option value="title_asc">Title ↑</option>
          <option value="title_desc">Title ↓</option>
          <option value="date_asc">Date ↑</option>
          <option value="date_desc">Date ↓</option>
        </select>
        <button type="submit" className="admin-btn">Apply</button>
      </form>


      <ul>
        {filtered.map((p) => (
          <li key={p.id} className="post-card">
            <img src={p.imageUrl} alt={p.title} className="w-36 rounded" />
            <div className="flex-1">
              <Link href={`/admin/posts/${p.id}`}>
                <h2 className="post-title">{p.title}</h2>
              </Link>
              <p><strong>Tags:</strong> {p.tags}</p>
              <p><strong>Date:</strong> {new Date(p.date).toLocaleDateString()}</p>
              <p><strong>Status:</strong> {p.active ? "Active" : "Inactive"}</p>
              <form action={`/api/toggle/${p.id}`} method="POST" className="mt-2">
                <button type="submit" className="admin-btn px-3 py-1">Toggle Active</button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </main>

  );
}
  */

import { isLoggedIn } from "../../../utils/auth";
import { redirect } from "next/dist/client/components/navigation";
import Link from "next/link";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type SearchParams = {
  query?: string;
  tag?: string;
  active?: string;
  sort?: string;
};

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const loggedIn = await isLoggedIn();
  if (!loggedIn) {
    redirect("/admin/login");
  }

  // 🔹 Fetch all posts from the database
  let posts = await prisma.post.findMany({
    orderBy: { date: "desc" },
  });

  // 🔍 FILTER: title OR content
  if (params.query) {
    const q = params.query.toLowerCase();
    posts = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q)
    );
  }

  // 🏷 FILTER: tags
  if (params.tag) {
    posts = posts.filter((p) =>
      p.tags?.toLowerCase().includes(params.tag!.toLowerCase())
    );
  }

  // 👁 FILTER: active / inactive
  if (params.active === "true") {
    posts = posts.filter((p) => p.active === true);
  } else if (params.active === "false") {
    posts = posts.filter((p) => p.active === false);
  }

  // 🔃 SORTING
  if (params.sort === "title_asc") {
    posts.sort((a, b) => a.title.localeCompare(b.title));
  } else if (params.sort === "title_desc") {
    posts.sort((a, b) => b.title.localeCompare(a.title));
  } else if (params.sort === "date_asc") {
    posts.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  } else if (params.sort === "date_desc") {
    posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  return (
    <main className="p-8 font-sans">
      <h1 className="admin-title" style={{ fontSize: "40px" }}>Admin Dashboard</h1>

      {/* Logout */}
      <form action="/api/logout" method="POST" className="mb-4">
        <button type="submit" className="admin-btn" style={{ fontSize: "25px" }}>
          Logout
        </button>
      </form>

      {/* Create Post */}
      <Link href="/admin/posts/create">
        <button className="admin-btn mb-6" style={{ fontSize: "25px" }}>Create Post</button>
      </Link>

      {/* Filters */}
      <form method="GET" className="flex flex-wrap gap-2 mb-6">
        <input name="query" placeholder="Search title/content" className="admin-input flex-1 min-w-[150px]" />
        <input name="tag" placeholder="Filter by tag" className="admin-input flex-1 min-w-[120px]" />
        <select name="active" className="admin-input">
          <option value="">All</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
        <select name="sort" className="admin-input">
          <option value="">Sort</option>
          <option value="title_asc">Title ↑</option>
          <option value="title_desc">Title ↓</option>
          <option value="date_asc">Date ↑</option>
          <option value="date_desc">Date ↓</option>
        </select>
        <button type="submit" className="admin-btn">Apply</button>
      </form>

      {/* Post List */}
      <ul>
        {posts.map((p) => (
          <li key={p.id} className="post-card">
            <img src={p.imageUrl} alt={p.title} className="w-36 rounded" />
            <div className="flex-1">
              <Link href={`/admin/posts/${p.id}`}>
                <h2 className="post-title">{p.title}</h2>
              </Link>
              <p><strong>Tags:</strong> {p.tags}</p>
              <p><strong>Date:</strong> {new Date(p.date).toLocaleDateString()}</p>
              <p><strong>Status:</strong> {p.active ? "Active" : "Inactive"}</p>
              <form action={`/api/toggle/${p.id}`} method="POST" className="mt-2">
                <button type="submit" className="admin-btn px-3 py-1">Toggle Active</button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
