/**
 * 書体の見比べ用。本番では書体は決め打ちにし、表示のカスタマイズには出さない
 * （app/layout.tsx で VERCEL_ENV が production のときは書体の項目を出さない）。
 * 標準以外は、選ばれたときだけ Google Fonts から読み込む（すべて SIL Open Font License の無料書体）
 */

/** Google Fonts の css2 に渡す指定（読み込むウェイト） */
export const FAMILIES = {
  "Inter Tight": "Inter+Tight:wght@400;500;600;700",
  Geist: "Geist:wght@400;500;600;700",
  "Schibsted Grotesk": "Schibsted+Grotesk:wght@400;500;600;700",
  "Instrument Sans": "Instrument+Sans:wght@400;500;600;700",
  "Zen Kaku Gothic New": "Zen+Kaku+Gothic+New:wght@400;500;700",
} as const;

export type Family = keyof typeof FAMILIES;

/** セリフ体（見出しに使うときは字間を少し戻す）。いまの候補には無い */
export const SERIF: Family[] = [];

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
  /** 大きな見出しの太さ（null は標準の 400） */
  displayWeight?: number | null;
};

export const STANDARD: FontChoice = {
  en: null,
  ja: null,
  display: null,
  jaDisplay: null,
  mono: null,
  displayWeight: null,
};

/** 和文は Zen角ゴシックで見比べる（2026-11-30 本人の希望） */
const ZEN = { ...STANDARD, ja: "Zen Kaku Gothic New" } as const;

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
    note: "Inter 400 / Noto Sans JP",
    choice: STANDARD,
  },
  {
    id: "inter-bold",
    name: "いまの書体を太く",
    note: "Inter 600 / Zen Kaku Gothic New",
    choice: { ...ZEN, displayWeight: 600 },
  },
  {
    id: "inter-tight",
    name: "詰まった太めのゴシック",
    note: "Inter Tight 600 / Zen Kaku Gothic New",
    choice: { ...ZEN, display: "Inter Tight", displayWeight: 600 },
  },
  {
    id: "geist",
    name: "すっきりした太めのゴシック",
    note: "Geist 600 / Zen Kaku Gothic New",
    choice: { ...ZEN, en: "Geist", displayWeight: 600 },
  },
  {
    id: "schibsted",
    name: "温かみのある太めのゴシック",
    note: "Schibsted Grotesk 600 / Zen Kaku Gothic New",
    choice: { ...ZEN, display: "Schibsted Grotesk", displayWeight: 600 },
  },
  {
    id: "instrument",
    name: "少し個性のある太めのゴシック",
    note: "Instrument Sans 600 / Zen Kaku Gothic New",
    choice: { ...ZEN, display: "Instrument Sans", displayWeight: 600 },
  },
];
