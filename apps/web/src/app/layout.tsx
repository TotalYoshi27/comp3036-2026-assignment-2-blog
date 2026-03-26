// import "@repo/ui/styles.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { cookies } from "next/headers";
import "./globals.css";
import { toUrlPath } from "@repo/utils/url";
import { TagList } from "@/components/Menu/TagList";
import { posts } from "@repo/db/data";
import Link from "next/link";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Full-Stack Blog",
  description: "Blog about full stack development",
};
/*
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const serverCookies = await cookies();
  const theme = serverCookies.get("theme")?.value || "light";

  return (
    <html lang="en" data-theme={theme}>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
*/

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const serverCookies = await cookies();
  const theme = serverCookies.get("theme")?.value || "light";

  return (
    <html lang="en" data-theme={theme}>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="flex h-screen">
          
          {/* SIDEBAR */}
          <aside className="w-64 border-r border-gray-200 p-6">
            <h1 className="text-xl font-bold text-wsu mb-6">
              Full Stack Blog
            </h1>

            <nav className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-2">Categories</p>
                <ul className="space-y-2">
                  <li><Link href={`/category/${toUrlPath("React")}`}>React</Link></li>
                  <li><Link href={`/category/${toUrlPath("Node")}`}>Node</Link></li>
                  <li><Link href={`/category/${toUrlPath("Mongo")}`}>Mongo</Link></li>
                  <li><Link href={`/category/${toUrlPath("DevOps")}`}>DevOps</Link></li>
                </ul>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2 mt-6">History</p>
                <ul className="space-y-2">
                  <li><a href="/history/2024/12">December 2024</a></li>
                  <li><a href="/history/2022/04">April 2022</a></li>
                  <li><a href="/history/2020/03">March 2020</a></li>
                </ul>
              </div>

              <div className="mt-6">
                <TagList posts={posts} />
              </div>
            </nav>
          </aside>

          {/* MAIN AREA */}
          <div className="flex-1 flex flex-col">

            {/* SEARCH BAR */}
            <header className="flex items-center justify-between p-4 border-b">
              <form action="/search" method="get" className="flex">
                <input
                  type="text"
                  name="q"
                  placeholder="Search"
                  className="border rounded px-3 py-2 w-64"
                />
                <button
                  type="submit"
                  className="border px-4 py-2 rounded ml-2"
                >
                  🔍 Search
                </button>
              </form>

              <button className="border px-4 py-2 rounded">
                🌙 Dark Mode
              </button>
            </header>

            {/* PAGE CONTENT */}
            <main className="p-6 overflow-y-auto">
              <div className="max-w-5xl">
                {children}
              </div>
            </main>

          </div>
        </div>
      </body>

    </html>
  );
}