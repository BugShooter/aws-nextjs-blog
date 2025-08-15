import { Suspense } from "react";
import Posts from "./Posts";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <h1>Welcome to Next.js Blog Application</h1>
      <h2>Rescent posts:</h2>
      <Suspense fallback={<div>Loading posts...</div>}>
        <Posts />
      </Suspense>
    </main>
  );
}
