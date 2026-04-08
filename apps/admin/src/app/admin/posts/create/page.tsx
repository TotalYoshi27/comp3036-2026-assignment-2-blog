/*
"use client";

import { isLoggedIn } from "../../../../utils/auth";
import { redirect } from "next/navigation";

export default function CreatePage() {
  return (
    <main>
      <h1>Create Post</h1>

      <form
        action="/api/posts"
        method="POST"
        onSubmit={(e) => {
          const formData = new FormData(e.currentTarget);
          const title = formData.get("title");

          if (!title) {
            e.preventDefault();
            alert("Title is required");
          }
        }}
      >
        <input name="title" placeholder="Title" required />

        <textarea
          name="description"
          placeholder="Description"
          maxLength={200}
          required
        />

        <textarea name="content" placeholder="Content" required />

        <input name="tags" placeholder="tag1, tag2" />

        <input name="image" placeholder="Image URL" required />

        <button type="submit">Save</button>
      </form>
    </main>
  );
}
  */

/* - Best one so far
import { isLoggedIn } from "../../../../utils/auth";
import { redirect } from "next/dist/client/components/navigation";
import PostForm from "../../components/PostForm";

export default async function CreatePage() {
  const loggedIn = await isLoggedIn();

  if (!loggedIn) {
    redirect("/admin/login");
  }

  return (
    <main>
      <h1 className="admin-title" style={{ fontSize: "40px" }}>Create Post</h1>

      <PostForm action="/api/posts" />
    </main>
  );
}
*/

import PostForm from "../../components/PostForm";

export default function CreatePage() {
  return (
    <main>
      <h1>Create Post</h1>
      <PostForm action="/api/posts" method="POST" />
    </main>
  );
}