/**
 * 表示のカスタマイズの設定と、ページへの反映。
 * 配色・動きを <html data-palette / data-motion> で切り替える（書体は 2026-11-30 に決め打ちにした）。
 * 保存はこのブラウザの localStorage だけ（サーバーには送らない）
 */
import { MOTION_EVENT, type MotionLevel } from "@/lib/motion";

export const STORAGE_KEY = "customize";

export type PaletteId = "ink" | "dusty" | "lab";

/** 配色の案（色の値は styles/themes.css。swatch はパネルの見本用に、トーン 1〜5 の背景色を写したもの） */
export const PALETTES: {
  id: PaletteId;
  name: string;
  swatch: string[];
}[] = [
  {
    id: "ink",
    name: "墨",
    swatch: ["#fbfbfa", "#eeeeea", "#dcdcd6", "#2b2b29", "#141414"],
  },
  {
    id: "dusty",
    name: "くすみ",
    swatch: ["#f7f4ef", "#e8e1d5", "#cdd3c6", "#2e3a40", "#1b1d1f"],
  },
  {
    id: "lab",
    name: "青灰",
    swatch: ["#eceef0", "#d7dadf", "#929aa6", "#49576b", "#222933"],
  },
];

export const MOTIONS: { id: MotionLevel; name: string }[] = [
  { id: "snappy", name: "きびきび" },
  { id: "relaxed", name: "ゆったり" },
  { id: "slow", name: "もっとゆったり" },
];

export type Settings = {
  palette: PaletteId;
  motion: MotionLevel;
};

export const DEFAULTS: Settings = {
  palette: "ink",
  motion: "relaxed",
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

/** 設定をページに反映する */
export function applySettings(s: Settings) {
  const root = document.documentElement;
  if (s.palette === DEFAULTS.palette) delete root.dataset.palette;
  else root.dataset.palette = s.palette;

  const prevMotion = root.dataset.motion;
  if (s.motion === "relaxed") delete root.dataset.motion;
  else root.dataset.motion = s.motion;
  if (prevMotion !== root.dataset.motion) {
    window.dispatchEvent(new Event(MOTION_EVENT));
  }
}
