/**
 * 表示のカスタマイズの設定と、ページへの反映。
 * 配色（ライト / デフォルト / ダーク）とスピード（1 / 2 / 3）を <html data-palette / data-motion> で切り替える。
 * 既定はデフォルト（青灰）とスピード 1（どちらも属性なし）。書体は 2026-11-30 に決め打ちにした。
 * 保存はこのブラウザの localStorage だけ（サーバーには送らない）
 */
import { MOTION_EVENT, type MotionLevel } from "@/lib/motion";

export const STORAGE_KEY = "customize";

export type PaletteId = "ink" | "lab" | "dark";

/** 配色（色の値は styles/themes.css。swatch はパネルの見本用に、トーン 1〜5 の背景色を写したもの） */
export const PALETTES: {
  id: PaletteId;
  name: string;
  swatch: string[];
}[] = [
  {
    id: "ink",
    name: "ライト",
    swatch: ["#fbfbfa", "#eeeeea", "#dcdcd6", "#2b2b29", "#141414"],
  },
  {
    id: "lab",
    name: "デフォルト",
    swatch: ["#eceef0", "#d7dadf", "#929aa6", "#49576b", "#222933"],
  },
  {
    id: "dark",
    name: "ダーク",
    swatch: ["#141414", "#1f1f1e", "#2b2b29", "#e6e6e2", "#fbfbfa"],
  },
];

/** スピード：1 はブラウザ標準のスクロール（慣性なし）、2・3 は慣性スクロール（3 がいちばんゆっくり） */
export const MOTIONS: { id: MotionLevel; name: string; note: string }[] = [
  { id: "native", name: "1", note: "標準" },
  { id: "relaxed", name: "2", note: "ゆったり" },
  { id: "slow", name: "3", note: "もっとゆったり" },
];

export type Settings = {
  palette: PaletteId;
  motion: MotionLevel;
};

export const DEFAULTS: Settings = {
  palette: "lab",
  motion: "native",
};

export function loadSettings(): Settings {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    return {
      palette: PALETTES.some((p) => p.id === saved.palette)
        ? saved.palette
        : DEFAULTS.palette,
      motion: MOTIONS.some((m) => m.id === saved.motion)
        ? saved.motion
        : DEFAULTS.motion,
    };
  } catch {
    return DEFAULTS;
  }
}

export function saveSettings(s: Settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    // 保存できない環境でも、表示の切り替え自体は動かす
  }
}

/** 設定をページに反映する（既定の値のときは属性を外す） */
export function applySettings(s: Settings) {
  const root = document.documentElement;
  if (s.palette === DEFAULTS.palette) delete root.dataset.palette;
  else root.dataset.palette = s.palette;

  const prevMotion = root.dataset.motion;
  if (s.motion === DEFAULTS.motion) delete root.dataset.motion;
  else root.dataset.motion = s.motion;
  if (prevMotion !== root.dataset.motion) {
    window.dispatchEvent(new Event(MOTION_EVENT));
  }
}
