import { isLoggedIn } from "../../utils/auth";
import Link from "next/link";

export default async function AdminPage() {
  const loggedIn = await isLoggedIn();

  // If not logged in, show login link or redirect to login page
  if (!loggedIn) {
    return (
      <main>
        <h1>Admin Login</h1>
        <Link href="/admin/login">Go to Login</Link>
      </main>
    );
  }

  // If logged in, show admin dashboard (or redirect to posts)
  return (
    <main>
      <h1>Welcome Admin</h1>
      <Link href="/admin/posts">Go to Posts</Link>
      <form action="/api/logout" method="POST">
        <button type="submit">Logout</button>
      </form>
    </main>
  );
}
