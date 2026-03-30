import { Main } from "@/components/Main";
import { posts } from "@repo/db/data";
import Link from "next/link";
/*
import { AppLayout } from "../components/Layout/AppLayout";
import { Main } from "../components/Main";
import styles from "./page.module.css";

import Link from "next/link";
import { posts, type Post } from "@repo/db/data";
*/

/*
export default function Home() {
  return (
    <AppLayout>
      <Main posts={posts} className={styles.main} />
    </AppLayout>
  );
}
*/

/*
export default function Home() {
  return <Main posts={posts} />;
}
*/


/* - this is the best one
export default function Page() {
  const activePosts = posts.filter((post) => post.active);

  return <Main posts={activePosts} />;
}
*/

export default function Page() {
  const activePosts = posts.filter((post) => post.active);

  return (
    <div className="p-4">
      {activePosts.map(post => (
        <article key={post.id} data-test-id={`blog-post-${post.id}`}>
          <h2>
            <Link href={`/post/${post.urlId}`}>{post.title}</Link>
          </h2>
          <p>{post.category}</p>
          <p>#{post.tags.split(",").join(" #")}</p>
          <p>{post.date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</p>
          <p>{post.views} views</p>
          <p>{post.likes} likes</p>
        </article>
      ))}
    </div>
  );
}

/*
import Link from "next/link";
import { posts } from "@repo/db/data";
import { history } from "@/functions/history";
import { toUrlPath } from "@repo/utils/url";

export default function HomePage() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Home</h1>


      {posts.map(post => (
        <div key={post.id}>
          <h2>{post.title}</h2>
        </div>
      ))}


      <section>
        <h3>History</h3>
        {history(posts).map(item => (
          <div key={item}>{item}</div>
        ))}
      </section>


      <section>
        <h3>Tags</h3>
      </section>


      <button>Toggle Dark Mode</button>


      <input type="text" placeholder="Search..." />
    </div>
  );
}
*/