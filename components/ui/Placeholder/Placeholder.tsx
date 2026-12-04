import styles from "./Placeholder.module.css";

/** 画像・動画が用意できるまでの仮の面。無地の面に小さなラベルだけ（2026-12-04 に対角線の×をやめた） */
export function Placeholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={[styles.ph, className].filter(Boolean).join(" ")}
      role="img"
      aria-label={`${label}（準備中）`}
    >
      <span className={styles.text} aria-hidden="true">
        {label}
      </span>
    </div>
  );
}
