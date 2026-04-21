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