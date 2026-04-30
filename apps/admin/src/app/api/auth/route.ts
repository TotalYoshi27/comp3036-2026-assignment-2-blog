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

  // Create JWT Token
  const token = jwt.sign(
    { user: "admin" },
    SECRET,
    { expiresIn: "3m" } 
  );

  const res = NextResponse.redirect(new URL("/", req.url));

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

// LOGIN (POST)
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
    { expiresIn: "3m" }
  );

  const res = NextResponse.redirect(new URL("/", req.url));

  res.cookies.set("auth_token", token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });

  return res;
}

// LOGOUT (DELETE)
export async function DELETE(req: Request) {
  const res = NextResponse.redirect(new URL("/", req.url));

  res.cookies.set("auth_token", "", {
    expires: new Date(0), // delete cookie
    path: "/",
  });

  return res;
}