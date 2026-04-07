import { cookies } from "next/headers";

export async function POST() {
  // Delete the auth_token cookie
  const cookieStore = await cookies();
  cookieStore.delete("auth_token");

  // Redirect back to the admin login page
  return new Response(null, {
    status: 302,
    headers: {
      Location: "/admin/login",
    },
  });
}
