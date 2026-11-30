import { Arrow } from "@/components/ui/Arrow/Arrow";
import Link from "next/link";
import { opticalIndent } from "@/lib/optical";
import styles from "./not-found.module.css";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className={`container ${styles.page}`}>
      <p className="label">404</p>
      <h1
        className={styles.title}
        style={{ textIndent: opticalIndent("Page not found") }}
      >
        Page not found
      </h1>
      <p className={styles.text}>お探しのページは見つかりませんでした。</p>
      <Link href="/" className={`${styles.link} line-link`}>
        トップページへ <Arrow dir="right" />
      </Link>
    </main>
  );
}
