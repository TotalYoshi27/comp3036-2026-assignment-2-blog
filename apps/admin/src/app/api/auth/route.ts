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
    { expiresIn: "14d" } 
    // Change to 1 hr for more security, set at 14 days to prevent playwright tests failing if left logged in more than 1hr
  );

  const res = NextResponse.redirect(new URL("/", req.url));

  res.cookies.set("auth_token", token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });

  return res;
}