"use client";

import { useState } from "react";
import { posts } from "@repo/db/data";
import Link from "next/link";

export default function PostList() {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const [date, setDate] = useState("");
  const [sort, setSort] = useState("");
  const [active, setActive] = useState("");

  let filtered = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Filter by content/title
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q)
    );
  }

  // Filter by tag
  if (tag) {
    filtered = filtered.filter((p) =>
      p.tags?.toLowerCase().includes(tag.toLowerCase())
    );
  }

  // Filter by date
  if (date.length === 8) {
    const day = date.slice(0, 2);
    const month = date.slice(2, 4);
    const year = date.slice(4, 8);

    const filterDate = new Date(`${year}-${month}-${day}`);

    filtered = filtered.filter((p) => new Date(p.date) >= filterDate);
  }

  // Filter by activity status
  if (active === "true") {
    filtered = filtered.filter((p) => p.active === true);
  } else if (active === "false") {
    filtered = filtered.filter((p) => p.active === false);
  }

  // Sorting title and date
  if (sort === "title-asc") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === "title-desc") {
    filtered.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sort === "date-asc") {
    filtered.sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  } else if (sort === "date-desc") {
    filtered.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  return (
    <main className="p-8 font-sans">
      <h1 className="admin-title text-4xl mb-4">
        Admin of Full Stack Blog
      </h1>

      <form action="/api/logout" method="POST" className="mb-4">
        <button type="submit" className="admin-btn text-xl">
          Logout
        </button>
      </form>

      <Link href="/posts/create">
        <button className="admin-btn mb-6 text-xl">Create Post</button>
      </Link>

      <div className="flex flex-wrap gap-4 mb-6">
        <label className="flex flex-col">
          Filter by Content:
          <input
            className="admin-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <label className="flex flex-col">
          Filter by Tag:
          <input
            className="admin-input"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          />
        </label>

        <label className="flex flex-col">
          Filter by Date Created:
          <p>
            (DDMMYYYY):
          </p>
          <input
            className="admin-input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>

        <label className="flex flex-col">
          Sort By:
          <select
            className="admin-input"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">None</option>
            <option value="title-asc">title-asc</option>
            <option value="title-desc">title-desc</option>
            <option value="date-asc">date-asc</option>
            <option value="date-desc">date-desc</option>
          </select>
        </label>

        <label className="flex flex-col">
          Filter by Status:
          <select
            className="admin-input"
            value={active}
            onChange={(e) => setActive(e.target.value)}
          >
            <option value="">All</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </label>
      </div>

      <div className="space-y-4">
        {filtered.map((p) => (
          <article
            key={p.id}
            className="post-card flex gap-4 p-4 border rounded"
          >
            <img src={p.imageUrl} alt={p.title} className="w-36 rounded" />

            <div className="flex-1">
              <Link href={`/post/${p.urlId}`}>
                <h2 className="post-title text-xl font-bold">
                  {p.title}
                </h2>
              </Link>

              <p>
                {p.tags
                  .split(",")
                  .map((tag) => `#${tag.trim()}`)
                  .join(", ")}
              </p>

              <p>
                Posted on{" "}
                {new Date(p.date).toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>

              <p>{p.category}</p>

              <button
                className="admin-btn mt-2"
                onClick={() =>
                  alert(`Post is ${p.active ? "Active" : "Inactive"}`)
                }
              >
                {p.active ? "Active" : "Inactive"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
