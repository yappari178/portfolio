/**
 * 動きの段階（<html data-motion>）。表示のカスタマイズで選べる。
 * - snappy：きびきび（慣性なし・表示の演出なし）
 * - relaxed：ゆったり（既定。属性なし）
 * - slow：もっとゆったり
 * 長さの値は styles/tokens.css と globals.css、スクロールの値は下の SCROLL
 */
export type MotionLevel = "snappy" | "relaxed" | "slow";

export const MOTION_EVENT = "motion:change";

export const getMotion = (): MotionLevel => {
  const v = document.documentElement.dataset.motion;
  return v === "snappy" || v === "slow" ? v : "relaxed";
};

export const isSnappy = () => getMotion() === "snappy";

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * 慣性スクロール（Lenis）の強さと、ページ内リンクで移動するときの長さ（秒）。
 * lerp は小さいほど慣性が強い（Lenis の既定は 0.1）
 */
export const SCROLL: Record<
  Exclude<MotionLevel, "snappy">,
  { lerp: number; wheel: number; anchor: number }
> = {
  relaxed: { lerp: 0.07, wheel: 0.85, anchor: 2.0 },
  slow: { lerp: 0.05, wheel: 0.8, anchor: 2.6 },
};
