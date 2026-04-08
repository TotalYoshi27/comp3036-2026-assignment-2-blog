import { isLoggedIn } from "../../../../utils/auth";
import { redirect } from "next/dist/client/components/navigation";
//import { prisma } from "@/prisma"; // adjust path if needed
import { posts } from "@repo/db/data";

/*
export default async function EditPage(props: { params: { id: string } }) {
  const { params } = props; // ensures params.id is accessible

  const loggedIn = await isLoggedIn();
  if (!loggedIn) {
    redirect("/admin/login");
  }

  // Fetch post directly from Prisma
  
  //const post = await prisma.post.findUnique({
  //  where: { id: Number(params.id) },
  });
  //
 const post = posts.find(p => p.id === Number(params.id));

  if (!post) {
    return <main>Post not found</main>;
  }

  return (
    <main>
      <h1>Edit Post</h1>

      <form method="POST" action={`/api/posts/${params.id}`}>
        <input name="title" defaultValue={post.title} required />

        <textarea
          name="description"
          defaultValue={post.description}
          maxLength={200}
          required
        />

        <textarea name="content" defaultValue={post.content} required />

        <input name="tags" defaultValue={post.tags} />

        <input name="image" defaultValue={post.imageUrl} required />

        <button type="submit">Save</button>
      </form>
    </main>
  );
}
*/

/*
export default async function EditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const loggedIn = await isLoggedIn();
  if (!loggedIn) {
    redirect("/admin/login");
  }

  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return <main>Post not found</main>;
  }

  return (
    <main>
      <h1>Edit Post</h1>

      <form method="POST" action={`/api/posts/${id}`}>
        <input name="title" defaultValue={post.title} required />
        <textarea name="description" defaultValue={post.description} required />
        <textarea name="content" defaultValue={post.content} required />
        <input name="tags" defaultValue={post.tags} />
        <input name="image" defaultValue={post.imageUrl} required />
        <button type="submit">Save</button>
      </form>
    </main>
  );
}
*/

/* - Best one so far
import PostForm from "../../components/PostForm";

export default async function EditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const loggedIn = await isLoggedIn();
  if (!loggedIn) {
    redirect("/admin/login");
  }

  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return <main>Post not found</main>;
  }

  return (
    <main>
      <h1 className="admin-title" style={{ fontSize: "40px" }}>Edit Post</h1>

      <PostForm
        action={`/api/posts/${id}`}
        initialData={{
          title: post.title,
          description: post.description,
          content: post.content,
          tags: post.tags,
          imageUrl: post.imageUrl,
        }}
      />
    </main>
  );
}
*/

import PostForm from "../../components/PostForm";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const post = await prisma.post.findUnique({
    where: { id: Number(id) },
  });

  if (!post) return <p>Post not found</p>;

  return (
    <main>
      <h1>Edit Post</h1>
      <PostForm
        action={`/api/posts/${post.id}`}
        method="POST"
        initialData={post}
      />
    </main>
  );
}
