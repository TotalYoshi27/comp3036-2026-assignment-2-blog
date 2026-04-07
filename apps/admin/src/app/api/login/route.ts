import { cookies } from "next/headers";

export async function POST(request: Request) {
  const formData = await request.formData();
  const password = formData.get("password");

  if (password === "password") {
    // Set auth cookie
    (await cookies()).set("auth_token", "logged_in", {
      httpOnly: true,
      path: "/",
    });

    return new Response(null, {
      status: 302,
      headers: {
        Location: "/admin/posts",
      },
    });
  }

  // Wrong password
  return new Response("Invalid password", { status: 401 });
}
