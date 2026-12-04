import styles from "./StackList.module.css";

/**
 * 使用技術の一覧。枠で囲まず「Next.js / TypeScript / microCMS」と文字だけで並べる（2026-12-04）。
 * 区切りの「/」は CSS で付ける（読み上げでは項目ごとに読まれる）
 */
export function StackList({
  items,
  label,
}: {
  items: string[];
  label?: string;
}) {
  return (
    <ul className={styles.list} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
