import { isLoggedIn } from "../../../utils/auth";
import { redirect } from "next/dist/client/components/navigation";
import PostForm from "../../components/PostForm";
import Link from "next/link";

export default async function CreatePage() {
  const loggedIn = await isLoggedIn();

  if (!loggedIn) {
    redirect("/admin/login");
  }

  return (
    <main>
      <h1 className="admin-title" style={{ fontSize: "40px" }}>Create Post</h1>

      <Link href="/">
        <button className="admin-btn mb-6">
          ← Back to Posts List
        </button>
      </Link>

      <PostForm action="/api/posts" />
    </main>
  );
}