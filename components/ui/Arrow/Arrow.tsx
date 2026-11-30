import styles from "./Arrow.module.css";

export type ArrowDir = "right" | "left" | "up" | "down" | "up-right";

/** 12×12 の枠に、線の太さを揃えた矢印（軸 + 矢じり） */
const PATHS: Record<ArrowDir, string> = {
  right: "M1 6H11M7 2L11 6L7 10",
  left: "M11 6H1M5 2L1 6L5 10",
  up: "M6 11V1M2 5L6 1L10 5",
  down: "M6 1V11M2 7L6 11L10 7",
  "up-right": "M2 10L10 2M4 2H10V8",
};

/**
 * 矢印アイコン。フォントの「↗ ↓ →」は字によって太さ・大きさ・高さがばらつくため、SVG で統一する。
 * - 大きさは文字に合わせて伸び縮みし、ベースラインから大文字の高さまでに収まる
 * - 線の太さは周りの文字（Inter）の縦線に合わせてある。太字の横では --arrow-stroke で太くする
 * - 読み上げには不要なので aria-hidden
 */
export function Arrow({
  dir,
  className,
}: {
  dir: ArrowDir;
  className?: string;
}) {
  return (
    <svg
      className={[styles.arrow, className].filter(Boolean).join(" ")}
      viewBox="0 0 12 12"
      aria-hidden="true"
      focusable="false"
      data-dir={dir}
    >
      <path d={PATHS[dir]} />
    </svg>
  );
}
