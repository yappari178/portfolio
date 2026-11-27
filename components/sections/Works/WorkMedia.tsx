"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import styles from "./Works.module.css";

type Props = {
  title: string;
  address: string;
  aspect: string;
  design: ReactNode;
  /** 無ければ Design / Code の切り替えを出さない */
  code?: ReactNode;
};

/**
 * ブラウザ枠 + Design / Code 切り替え。
 * 中身（動画・コード）はサーバーで組み立てたものを受け取り、表示を切り替えるだけ。
 * 両方とも DOM に残すので、切り替えても動画を読み直さない
 */
export function WorkMedia({ title, address, aspect, design, code }: Props) {
  const [view, setView] = useState<"design" | "code">("design");

  return (
    <div className={styles.media}>
      <div className={styles.browser}>
        <div className={styles.bar} aria-hidden="true">
          <i />
          <i />
          <i />
          <span className={styles.address}>{address}</span>
        </div>
        <div
          className={styles.screen}
          style={{ "--aspect": aspect } as CSSProperties}
        >
          <div className={styles.view} hidden={view !== "design"}>
            {design}
          </div>
          {code && (
            <div className={styles.view} hidden={view !== "code"}>
              {code}
            </div>
          )}
        </div>
      </div>

      {code && (
        <div
          className={styles.seg}
          role="group"
          aria-label={`${title} の表示の切り替え`}
        >
          {(["design", "code"] as const).map((v) => (
            <button
              key={v}
              type="button"
              className={styles.segButton}
              aria-pressed={view === v}
              onClick={() => setView(v)}
            >
              {v === "design" ? "Design" : "Code"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
