/*
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();
  const password = formData.get("password"); // get password from login forms // app/post/[urlId]/page.tsx and app/page.tsx

  if (password === "123") {
    const res = NextResponse.redirect(new URL("/", request.url));

    res.cookies.set("auth_token", "123", {
      httpOnly: true,
      path: "/",
    });

    return res;
  }

  return new Response("Invalid", { status: 401 });
}
*/