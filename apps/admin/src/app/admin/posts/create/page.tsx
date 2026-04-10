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