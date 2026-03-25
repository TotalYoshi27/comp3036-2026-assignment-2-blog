//import { posts } from "@repo/db/data";
import { AppLayout } from "../components/Layout/AppLayout";
import { Main } from "../components/Main";
import styles from "./page.module.css";

import Link from "next/link";
import { posts, type Post } from "@repo/db/data";
/*
export default function Home() {
  return (
    <AppLayout>
      <Main posts={posts} className={styles.main} />
    </AppLayout>
  );
}
*/

export default function Home() {
  return <Main posts={posts} />;
}
