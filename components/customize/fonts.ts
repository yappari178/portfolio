/**
 * 表示のカスタマイズで選べる書体。
 * 標準の書体は next/font（和文は使う文字だけに絞った自前のファイル）で読み込み済み。
 * それ以外は、選ばれたときだけ Google Fonts から読み込む（すべて SIL Open Font License の無料書体）
 */

/** Google Fonts の css2 に渡す指定（読み込むウェイト） */
export const FAMILIES = {
  Geist: "Geist:wght@400;500;600",
  "Geist Mono": "Geist+Mono:wght@400;500",
  "IBM Plex Sans": "IBM+Plex+Sans:wght@400;500;600",
  "IBM Plex Sans JP": "IBM+Plex+Sans+JP:wght@400;500;600",
  "IBM Plex Mono": "IBM+Plex+Mono:wght@400;500",
  "Zen Kaku Gothic New": "Zen+Kaku+Gothic+New:wght@400;500;700",
  "Source Serif 4": "Source+Serif+4:opsz,wght@8..60,400;8..60,500;8..60,600",
  Newsreader: "Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600",
  Spectral: "Spectral:wght@400;500;600",
  Petrona: "Petrona:wght@400;500;600",
  Literata: "Literata:opsz,wght@7..72,400;7..72,500;7..72,600",
  "Shippori Mincho": "Shippori+Mincho:wght@400;500;600",
  "BIZ UDPGothic": "BIZ+UDPGothic:wght@400;700",
} as const;

export type Family = keyof typeof FAMILIES;

/** セリフ体（見出しに使うときは字間を少し戻す） */
export const SERIF: Family[] = [
  "Source Serif 4",
  "Newsreader",
  "Spectral",
  "Petrona",
  "Literata",
];

/** null の項目は標準の書体のまま */
export type FontChoice = {
  /** 欧文（本文・ナビなど） */
  en: Family | null;
  /** 和文 */
  ja: Family | null;
  /** 大きな見出し（欧文） */
  display: Family | null;
  /** 大きな和文（ステートメントなど） */
  jaDisplay: Family | null;
  /** 等幅（番号・コード） */
  mono: Family | null;
};

export const STANDARD: FontChoice = {
  en: null,
  ja: null,
  display: null,
  jaDisplay: null,
  mono: null,
};

/** 選べる組み合わせ */
export const FONT_PRESETS: {
  id: string;
  name: string;
  note: string;
  choice: FontChoice;
}[] = [
  {
    id: "standard",
    name: "標準",
    note: "Inter / Noto Sans JP",
    choice: STANDARD,
  },
  {
    id: "newsreader",
    name: "セリフの見出し",
    note: "Newsreader / Zen Kaku Gothic New",
    choice: { ...STANDARD, ja: "Zen Kaku Gothic New", display: "Newsreader" },
  },
  {
    id: "spectral",
    name: "細身のセリフ",
    note: "Spectral / Zen Kaku Gothic New",
    choice: { ...STANDARD, ja: "Zen Kaku Gothic New", display: "Spectral" },
  },
  {
    id: "geist",
    name: "すっきりしたゴシック",
    note: "Geist / Zen Kaku Gothic New",
    choice: {
      ...STANDARD,
      en: "Geist",
      ja: "Zen Kaku Gothic New",
      mono: "Geist Mono",
    },
  },
  {
    id: "plex",
    name: "統一感のある一式",
    note: "IBM Plex Sans / IBM Plex Sans JP",
    choice: {
      ...STANDARD,
      en: "IBM Plex Sans",
      ja: "IBM Plex Sans JP",
      mono: "IBM Plex Mono",
    },
  },
  {
    id: "mincho",
    name: "明朝のステートメント",
    note: "Source Serif 4 / しっぽり明朝",
    choice: {
      ...STANDARD,
      display: "Source Serif 4",
      jaDisplay: "Shippori Mincho",
    },
  },
  {
    id: "ud",
    name: "読みやすさ優先",
    note: "Inter / BIZ UDPゴシック",
    choice: { ...STANDARD, ja: "BIZ UDPGothic" },
  },
];
