/*
import { cookies } from "next/headers";

export async function POST() {
  const cookieStore = await cookies(); // get current cookies

  cookieStore.delete("auth_token"); // remove auth cookie on logout session

  // redirect to login page after logout
  return new Response(null, { 
    status: 302,
    headers: {
      Location: "/",
    },
  });
}
*/

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const res = NextResponse.redirect(new URL("/", req.url));

  res.cookies.set("auth_token", "", {
    expires: new Date(0), // delete cookie
    path: "/",
  });

  return res;
}