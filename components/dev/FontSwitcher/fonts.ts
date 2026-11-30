/**
 * フォントの見比べ用（確認用 URL・開発環境だけ。本番には出さない）。
 * 候補はすべて無料（SIL Open Font License）。見比べている間は Google Fonts から直接読み込む。
 * 採用が決まったら、いまの Noto Sans JP と同じように使う文字だけに絞って自前で持つ。
 */

/** Google Fonts の css2 に渡す指定（読み込むウェイト） */
export const FAMILIES = {
  Geist: "Geist:wght@400;500;600",
  "Geist Mono": "Geist+Mono:wght@400;500",
  "IBM Plex Sans": "IBM+Plex+Sans:wght@400;500;600",
  "IBM Plex Sans JP": "IBM+Plex+Sans+JP:wght@400;500;600",
  "IBM Plex Mono": "IBM+Plex+Mono:wght@400;500",
  "Instrument Sans": "Instrument+Sans:wght@400;500;600",
  "Instrument Serif": "Instrument+Serif",
  "Zen Kaku Gothic New": "Zen+Kaku+Gothic+New:wght@400;500;700",
  "Zen Old Mincho": "Zen+Old+Mincho:wght@400;500;600",
  "Shippori Mincho": "Shippori+Mincho:wght@400;500;600",
  "BIZ UDPGothic": "BIZ+UDPGothic:wght@400;700",
  "LINE Seed JP": "LINE+Seed+JP:wght@400;700",
  "M PLUS 2": "M+PLUS+2:wght@400;500;600",
} as const;

export type Family = keyof typeof FAMILIES;

/** 選べる書体。value が null のものは、いまサイトで使っている書体（next/font で読み込み済み） */
export const EN_OPTIONS: { label: string; value: Family | null }[] = [
  { label: "Inter（いま）", value: null },
  { label: "Geist", value: "Geist" },
  { label: "IBM Plex Sans", value: "IBM Plex Sans" },
  { label: "Instrument Sans", value: "Instrument Sans" },
];

export const JA_OPTIONS: { label: string; value: Family | null }[] = [
  { label: "Noto Sans JP（いま）", value: null },
  { label: "Zen Kaku Gothic New", value: "Zen Kaku Gothic New" },
  { label: "IBM Plex Sans JP", value: "IBM Plex Sans JP" },
  { label: "LINE Seed JP", value: "LINE Seed JP" },
  { label: "BIZ UDPゴシック", value: "BIZ UDPGothic" },
  { label: "M PLUS 2", value: "M PLUS 2" },
];

/** 大きな見出し（欧文）。null は本文の欧文と同じ */
export const DISPLAY_OPTIONS: { label: string; value: Family | null }[] = [
  { label: "本文の欧文と同じ", value: null },
  { label: "Instrument Serif（セリフ）", value: "Instrument Serif" },
];

/** 大きな和文（ステートメントなど）。null は本文の和文と同じ */
export const JA_DISPLAY_OPTIONS: { label: string; value: Family | null }[] = [
  { label: "本文の和文と同じ", value: null },
  { label: "しっぽり明朝", value: "Shippori Mincho" },
  { label: "Zen Old Mincho", value: "Zen Old Mincho" },
];

export const MONO_OPTIONS: { label: string; value: Family | null }[] = [
  { label: "JetBrains Mono（いま）", value: null },
  { label: "Geist Mono", value: "Geist Mono" },
  { label: "IBM Plex Mono", value: "IBM Plex Mono" },
];

export type FontChoice = {
  en: Family | null;
  ja: Family | null;
  display: Family | null;
  jaDisplay: Family | null;
  mono: Family | null;
};

export const CURRENT: FontChoice = {
  en: null,
  ja: null,
  display: null,
  jaDisplay: null,
  mono: null,
};

/** おすすめの組み合わせ（ボタン一つで切り替える） */
export const PRESETS: {
  id: string;
  name: string;
  note: string;
  choice: FontChoice;
}[] = [
  {
    id: "current",
    name: "いまのサイト",
    note: "Inter / Noto Sans JP / JetBrains Mono",
    choice: CURRENT,
  },
  {
    id: "geist",
    name: "Geist × Zen角ゴシック",
    note: "端正で今っぽい。和文は細身で軽く、品がある",
    choice: {
      ...CURRENT,
      en: "Geist",
      ja: "Zen Kaku Gothic New",
      mono: "Geist Mono",
    },
  },
  {
    id: "plex",
    name: "IBM Plex ファミリー",
    note: "欧文・和文・等幅が同じ設計で統一感。理知的",
    choice: {
      ...CURRENT,
      en: "IBM Plex Sans",
      ja: "IBM Plex Sans JP",
      mono: "IBM Plex Mono",
    },
  },
  {
    id: "instrument",
    name: "Instrument × Zen角ゴシック",
    note: "やわらかく上品。少しだけ人の手の温度",
    choice: { ...CURRENT, en: "Instrument Sans", ja: "Zen Kaku Gothic New" },
  },
  {
    id: "editorial",
    name: "見出しだけ明朝・セリフ",
    note: "本文は今のまま、大きな文字だけ明朝とセリフ。編集的で品がある",
    choice: {
      ...CURRENT,
      display: "Instrument Serif",
      jaDisplay: "Shippori Mincho",
    },
  },
  {
    id: "lineseed",
    name: "Inter × LINE Seed JP",
    note: "和文が明るく読みやすい。親しみやすさ寄り",
    choice: { ...CURRENT, ja: "LINE Seed JP" },
  },
  {
    id: "ud",
    name: "Inter × BIZ UDPゴシック",
    note: "読みやすさ最優先（UD フォント）。品は控えめ",
    choice: { ...CURRENT, ja: "BIZ UDPGothic" },
  },
];
