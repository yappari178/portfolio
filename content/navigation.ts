/**
 * ページ内のセクション。ヘッダーのナビ、スマホメニュー、セクション見出しの番号（01 / 05）で共通に使う。
 * id は各セクションの要素 id と一致させる
 */
export const sections = [
  { id: "works", label: "Works", num: "01" },
  { id: "expertise", label: "Expertise", num: "02" },
  { id: "about", label: "About", num: "03" },
  { id: "colophon", label: "Colophon", num: "04" },
  { id: "contact", label: "Contact", num: "05" },
] as const;

export type Section = (typeof sections)[number];
