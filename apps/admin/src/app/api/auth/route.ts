/*
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { env } from "@repo/env/admin";

const SECRET = env.JWT_SECRET;

export async function POST(req: Request) {
  const formData = await req.formData();
  const password = formData.get("password");

  if (password !== "123") {
    return new Response("Invalid password", { status: 401 });
  }

  // create token
  const token = jwt.sign({ user: "admin" }, SECRET, {
    expiresIn: "1h",
  });

  const res = NextResponse.redirect(new URL("/", req.url));

  res.cookies.set("auth_token", token, {
    httpOnly: true,
  });

  return res;
}

export async function DELETE() {
  const res = NextResponse.redirect(new URL("/", "http://localhost:3002"));

  res.cookies.delete("auth_token");

  return res;
}
*/

/*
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

  const token = jwt.sign(
    { user: "admin" },
    SECRET,
    { expiresIn: "1h" }
  );

  const res = NextResponse.json({ success: true });

  res.cookies.set("auth_token", token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });

  return res;
}
*/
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

  const token = jwt.sign(
    { user: "admin" },
    SECRET,
    { expiresIn: "14d" }
  );

  const res = NextResponse.redirect(new URL("/", req.url));

  res.cookies.set("auth_token", token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });

  return res;
}