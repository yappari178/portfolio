import { Arrow } from "@/components/ui/Arrow/Arrow";
import { signatureData } from "@/components/Signature/signature-data";
import { getProfile } from "@/lib/content";
import styles from "./Footer.module.css";

/** 黒背景のフッター。小さい白いサイン（静止）、更新日、ソースへのリンク */
export async function Footer() {
  const { name, links } = await getProfile();
  const year = process.env.LAST_UPDATED?.slice(0, 4);

  return (
    <footer data-tone="3" className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <p className={styles.meta}>
            <span>
              © {year} {name.en}
            </span>
            <span>Last updated {process.env.LAST_UPDATED}</span>
          </p>

          {/* サインの輪郭だけを使った静止版（アニメーション用のマスクは持たない） */}
          <svg
            className={styles.signature}
            viewBox={signatureData.viewBox}
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill="currentColor"
              fillRule="evenodd"
              d={signatureData.ink}
            />
          </svg>

          <p className={`${styles.meta} ${styles.links}`}>
            <a
              href={links.source}
              className="hover-line"
              target="_blank"
              rel="noopener noreferrer"
            >
              Source on GitHub <Arrow dir="up-right" />
              <span className="visually-hidden">（新しいタブで開きます）</span>
            </a>
            <a href="#main" className="hover-line">
              Back to top <Arrow dir="up" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
