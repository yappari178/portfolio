/**
 * 表示のカスタマイズの設定と、ページへの反映。
 * 配色・動きは <html data-palette / data-motion>、書体は CSS 変数（styles/tokens.css）の上書きで反映する。
 * 保存はこのブラウザの localStorage だけ（サーバーには送らない）
 */
import { MOTION_EVENT, type MotionLevel } from "@/lib/motion";
import {
  FAMILIES,
  FONT_PRESETS,
  SERIF,
  type Family,
  type FontChoice,
} from "./fonts";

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
  font: string;
  /** 自己紹介の文章を縦書きにする（確認用、PC のみ） */
  vertical: boolean;
};

export const DEFAULTS: Settings = {
  palette: "ink",
  motion: "relaxed",
  font: "standard",
  vertical: false,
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
      font: FONT_PRESETS.some((f) => f.id === saved.font)
        ? saved.font
        : DEFAULTS.font,
      vertical: saved.vertical === true,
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

/** Google Fonts の CSS をまだ読み込んでいなければ <link> を足す（選ばれた書体だけ） */
function loadFamily(family: Family | null) {
  if (!family) return;
  const id = `font-${family.replace(/\s+/g, "-")}`;
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${FAMILIES[family]}&display=swap`;
  document.head.appendChild(link);
}

const q = (f: Family) => `"${f}"`;

/** 書体を CSS 変数に反映する。null の項目は上書きしない（標準のまま） */
function applyFont(choice: FontChoice) {
  [choice.en, choice.ja, choice.display, choice.jaDisplay, choice.mono].forEach(
    loadFamily,
  );
  const root = document.documentElement.style;
  const set = (name: string, value: string | null) =>
    value ? root.setProperty(name, value) : root.removeProperty(name);

  const enSerif = !!choice.en && SERIF.includes(choice.en);
  const en = choice.en
    ? `${q(choice.en)}, ${enSerif ? "Georgia, serif" : '"Helvetica Neue", Arial, sans-serif'}`
    : null;
  // 和文の中の英数字は欧文の書体で出す。欧文がセリフ体のときはゴシックの和文と合わないので和文自身の英字を使う
  const enInJa = choice.en
    ? enSerif
      ? null
      : q(choice.en)
    : "var(--font-inter)";
  const jaBody = choice.ja ? q(choice.ja) : "var(--font-noto-sans-jp)";
  const ja =
    choice.en || choice.ja
      ? `${enInJa ? `${enInJa}, ` : ""}${jaBody}, "Hiragino Sans", "Hiragino Kaku Gothic ProN", sans-serif`
      : null;

  set("--font-en", en);
  set("--font-ja", ja);
  set("--font-sans", ja);
  set(
    "--font-display",
    choice.display
      ? `${q(choice.display)}, ${SERIF.includes(choice.display) ? "Georgia, serif" : '"Helvetica Neue", Arial, sans-serif'}`
      : null,
  );
  set(
    "--font-ja-display",
    choice.jaDisplay
      ? `${choice.display ? q(choice.display) : (enInJa ?? q(choice.jaDisplay))}, ${q(choice.jaDisplay)}, serif`
      : null,
  );
  // 見出しの太さ。太くしたときは字間を少しだけ詰める（セリフ体のときは逆に少し戻す）
  set(
    "--fw-ja-heading",
    choice.jaHeadingWeight ? String(choice.jaHeadingWeight) : null,
  );
  set(
    "--fw-display",
    choice.displayWeight ? String(choice.displayWeight) : null,
  );
  set(
    "--ls-display",
    choice.display && SERIF.includes(choice.display)
      ? "-0.012em"
      : choice.displayWeight && choice.displayWeight >= 600
        ? "-0.035em"
        : null,
  );
  set(
    "--font-mono",
    choice.mono ? `${q(choice.mono)}, ui-monospace, monospace` : null,
  );
}

/**
 * 設定をページに反映する。
 * showFonts が false（本番）のときは、書体は保存されていても標準のまま
 */
export function applySettings(s: Settings, showFonts = true) {
  const root = document.documentElement;
  if (s.palette === DEFAULTS.palette) delete root.dataset.palette;
  else root.dataset.palette = s.palette;

  const prevMotion = root.dataset.motion;
  if (s.motion === "relaxed") delete root.dataset.motion;
  else root.dataset.motion = s.motion;
  if (prevMotion !== root.dataset.motion) {
    window.dispatchEvent(new Event(MOTION_EVENT));
  }

  if (showFonts && s.vertical) root.dataset.vertical = "";
  else delete root.dataset.vertical;

  const preset =
    (showFonts && FONT_PRESETS.find((f) => f.id === s.font)) || FONT_PRESETS[0];
  applyFont(preset.choice);
}
