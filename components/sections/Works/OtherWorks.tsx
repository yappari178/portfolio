import { Arrow } from "@/components/ui/Arrow/Arrow";
import { Chips } from "@/components/ui/Chips/Chips";
import type { OtherWork } from "@/content/works";
import { HoverThumb } from "./HoverThumb";
import styles from "./Works.module.css";
import { revealDelay } from "@/lib/reveal";

/** その他の実績リスト（年・種類・技術・担当・公開リンク or NDA） */
export function OtherWorks({ items }: { items: OtherWork[] }) {
  return (
    <div className={styles.other}>
      <div className={styles.otherHead} data-reveal="up">
        <h3 className="label">(Other works)</h3>
        <p className={`label ${styles.otherNote}`}>
          非公開の案件は、面談時に詳細をご説明します
        </p>
      </div>

      <HoverThumb
        items={items.map((w) => ({ title: w.title, thumbnail: w.thumbnail }))}
      >
        <ul className={styles.rows}>
          {items.map((w, i) => (
            <li
              key={`${w.year}-${w.title}`}
              className={styles.row}
              data-reveal="up"
              style={revealDelay(i, 0.08)}
              data-thumb-index={i}
            >
              <span className={styles.rowYear}>{w.year}</span>
              <span className={styles.rowTitle}>
                {w.url ? (
                  // 行全体をクリックできるよう、リンクの ::after を行いっぱいに広げる
                  <a
                    href={w.url}
                    className={styles.rowLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {w.title}
                    <span className="visually-hidden">
                      （公開サイトを新しいタブで開きます）
                    </span>
                  </a>
                ) : (
                  w.title
                )}
              </span>
              <span className={styles.rowStack}>
                <Chips items={w.stack} label="使用技術" />
              </span>
              <span className={styles.rowRole}>{w.role}</span>
              <span className={styles.rowEnd}>
                {w.url ? (
                  <span className={styles.rowArrow} aria-hidden="true">
                    <Arrow dir="up-right" />
                  </span>
                ) : (
                  <span className={styles.nda}>
                    NDA
                    <span className="visually-hidden">（非公開の案件）</span>
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </HoverThumb>
    </div>
  );
}
