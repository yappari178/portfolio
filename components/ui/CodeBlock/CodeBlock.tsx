import { cacheLife } from "next/cache";
import { codeToHtml } from "shiki";
import styles from "./CodeBlock.module.css";

/**
 * Shiki は内部で Date.now() などを使うため、cacheComponents の事前レンダリングでは
 * "use cache" の中で呼ぶ（入力が同じなら結果も同じなのでキャッシュしてよい）
 */
async function highlight(source: string, lang: string) {
  "use cache";
  // コードはビルド時に決まるので、ページの再生成（ISR）を起こさない
  cacheLife("max");
  return codeToHtml(source, { lang, theme: "github-dark-default" });
}

type Props = {
  source: string;
  lang: string;
  filename: string;
  className?: string;
};

/**
 * コード抜粋。色付けはビルド時（サーバー）に Shiki で済ませるので、ブラウザに JS は送らない
 */
export async function CodeBlock({ source, lang, filename, className }: Props) {
  const html = await highlight(source, lang);

  return (
    <figure className={[styles.code, className].filter(Boolean).join(" ")}>
      <figcaption className={styles.filename}>{filename}</figcaption>
      {/* 横に長い行をキーボードでもスクロールできるよう tabIndex を付ける */}
      <div
        className={styles.scroll}
        tabIndex={0}
        role="region"
        aria-label={`${filename} のコード`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  );
}
