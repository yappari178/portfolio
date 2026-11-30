/**
 * 動きの設定（<html data-motion>）。確認用パネルで「いまの速さ（snappy）」と見比べるためのもの。
 * 本番では属性が付かない＝ゆったりした動き
 */
export const MOTION_EVENT = "motion:change";

export const isSnappy = () =>
  document.documentElement.dataset.motion === "snappy";

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
