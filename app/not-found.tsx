import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className={`container ${styles.page}`}>
      <p className="label">404</p>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.text}>お探しのページは見つかりませんでした。</p>
      <Link href="/" className={styles.link}>
        トップページへ <span aria-hidden="true">→</span>
      </Link>
    </main>
  );
}
