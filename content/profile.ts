/**
 * プロフィールまわりの文言。差し替えはこのファイルだけで完結させる。
 * ※ いまは仮の値を含む（CLAUDE.md 7章）
 */
export const profile = {
  name: { en: "Taishi Inaba", ja: "稲葉 泰志" },
  role: "Frontend Engineer",
  roleNote: "with a background in design",
  status: "現在、新しいポジションを探しています",
  hero: {
    cornerLeft: "Portfolio 2026",
    // 「Lighthouse 100」は実測値に合わせること（CLAUDE.md 2章）
    cornerRight: "Built with Next.js · Lighthouse 100",
  },
} as const;
