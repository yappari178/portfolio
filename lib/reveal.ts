import type { CSSProperties } from "react";

/**
 * 表示の演出（data-reveal）を順番にずらすための style。
 * i 番目の要素を base + i × step 秒だけ遅らせる（globals.css の --reveal-delay）
 */
export const revealDelay = (i: number, step = 0.08, base = 0): CSSProperties =>
  ({ "--reveal-delay": `${(base + i * step).toFixed(2)}s` }) as CSSProperties;
