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
  "Source Serif 4": "Source+Serif+4:opsz,wght@8..60,400;8..60,500;8..60,600",
  Newsreader: "Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600",
  Spectral: "Spectral:wght@400;500;600",
  Petrona: "Petrona:wght@400;500;600",
  Literata: "Literata:opsz,wght@7..72,400;7..72,500;7..72,600",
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
  { label: "Source Serif 4（セリフ）", value: "Source Serif 4" },
  { label: "Newsreader（セリフ）", value: "Newsreader" },
  { label: "Spectral（セリフ）", value: "Spectral" },
  { label: "Petrona（セリフ）", value: "Petrona" },
  { label: "Literata（セリフ）", value: "Literata" },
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
  { label: "Source Serif 4（素直・読みやすい）", value: "Source Serif 4" },
  { label: "Newsreader（洗練・編集的）", value: "Newsreader" },
  { label: "Spectral（細身で上品・やや広め）", value: "Spectral" },
  { label: "Petrona（現代的・飾り少なめ）", value: "Petrona" },
  { label: "Literata（しっかり・広め）", value: "Literata" },
  { label: "Instrument Serif（細長・飾り多め）", value: "Instrument Serif" },
];

/** セリフ体（見出しに使うときは字間を少し戻す） */
export const SERIF: Family[] = [
  "Source Serif 4",
  "Newsreader",
  "Spectral",
  "Petrona",
  "Literata",
  "Instrument Serif",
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
  // 和文は Zen角ゴシックに決定（2026-11-30）。英文の大きな見出しだけセリフを見比べる
  ...(
    [
      ["Source Serif 4", "素直で読みやすい。飾りが最も少ない"],
      ["Newsreader", "洗練された編集的な雰囲気。大きいサイズ用の字形がある"],
      ["Spectral", "細身で上品。字幅はやや広め"],
      ["Petrona", "現代的で飾りが少ない。やわらかさもある"],
      ["Literata", "しっかりして字幅が広い。落ち着いた印象"],
    ] as const
  ).map(([serif, note]) => ({
    id: `zen-${serif}`,
    name: `Zen角ゴ ＋ ${serif}`,
    note,
    choice: {
      ...CURRENT,
      ja: "Zen Kaku Gothic New",
      display: serif,
    } as FontChoice,
  })),
  {
    id: "zen-only",
    name: "Zen角ゴ（見出しは Inter のまま）",
    note: "比較用。和文だけ Zen角ゴシック",
    choice: { ...CURRENT, ja: "Zen Kaku Gothic New" },
  },
  {
    id: "geist",
    name: "Geist × Zen角ゴシック",
    note: "前回の候補。欧文もゴシックで端正に",
    choice: {
      ...CURRENT,
      en: "Geist",
      ja: "Zen Kaku Gothic New",
      mono: "Geist Mono",
    },
  },
];
