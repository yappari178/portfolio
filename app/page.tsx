import styles from "./page.module.css";

/**
 * ステップ1の確認用ページ（トークン・フォント・グリッド）。
 * ステップ2以降で Hero から順に置き換える。
 */
export default function Home() {
  return (
    <main className={`container ${styles.main}`}>
      <p className={styles.label}>(Step 1 — Tokens)</p>

      <h1 className={styles.section}>Selected Works</h1>
      <p className={styles.statement}>
        東京の制作会社でWebサイトの実装を担当している、
        <br />
        フロントエンドエンジニアです。
      </p>
      <p className={styles.title}>Project Title One</p>
      <p className={styles.body}>
        デザイン専門学校の出身。余白や文字組み、動きの速度まで、デザイナーの意図を理解して再現します。
      </p>
      <p className={styles.mono}>01 / 05 · 2026 · Next.js</p>

      <div className={`grid ${styles.grid}`} aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i}>{i + 1}</span>
        ))}
      </div>
    </main>
  );
}
