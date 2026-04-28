import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { env } from "@repo/env/admin";

const SECRET = env.JWT_SECRET;

export async function POST(req: Request) {
  let password: string | null = null;

  const contentType = req.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    const body = await req.json();
    password = body.password;
  } else {
    const formData = await req.formData();
    password = formData.get("password") as string | null;
  }

  if (password !== "123") {
    return new Response("Invalid password", { status: 401 });
  }

  // Create JWT Token
  const token = jwt.sign(
    { user: "admin" },
    SECRET,
    { expiresIn: "1hr" } 
    // Change to 1hr for more security, set at 14d days to prevent playwright tests failing if left logged in more than 1hr
    /* What if I just did this
    expiresIn: process.env.NODE_ENV === "test" ? "14d" : "1h", // This works so that when in browser it expires in 1hr but when running tests it expires in 14d
    - What I have currently is ok according to sir, just remember to logout before class
    */
  );

  const res = NextResponse.redirect(new URL("/", req.url));

  res.cookies.set("auth_token", token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });

  return res;
}