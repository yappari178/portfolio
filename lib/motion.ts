/**
 * スピード（<html data-motion>）。表示のカスタマイズで選べる。
 * - native：1。ブラウザ標準のスクロール（慣性なし）。既定なので属性なし
 * - relaxed：2。慣性スクロール・ゆったりした演出
 * - slow：3。もっとゆったり
 * 長さの値は styles/tokens.css と globals.css、スクロールの値は下の SCROLL
 */
export type MotionLevel = "native" | "relaxed" | "slow";

export const MOTION_EVENT = "motion:change";

export const getMotion = (): MotionLevel => {
  const v = document.documentElement.dataset.motion;
  return v === "relaxed" || v === "slow" ? v : "native";
};

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * 慣性スクロール（Lenis）の強さと、ページ内リンクで移動するときの長さ（秒）。
 * lerp は小さいほど慣性が強い（Lenis の既定は 0.1）
 */
export const SCROLL: Record<
  Exclude<MotionLevel, "native">,
  { lerp: number; wheel: number; anchor: number }
> = {
  relaxed: { lerp: 0.07, wheel: 0.85, anchor: 2.0 },
  slow: { lerp: 0.05, wheel: 0.8, anchor: 2.6 },
};
