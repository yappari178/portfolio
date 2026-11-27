/**
 * スキル一覧。レベルは 3 段階（盛らないこと。CLAUDE.md 7章）。
 * ※ いまはワイヤーフレームの仮の値
 */

export const skillLevels = {
  3: "実務で主に使用",
  2: "実務経験あり",
  1: "個人開発・学習中",
} as const;

export type SkillLevel = keyof typeof skillLevels;

export type SkillCategory = {
  title: string;
  items: { name: string; level: SkillLevel }[];
};

export const skills: SkillCategory[] = [
  {
    title: "Markup / Style",
    items: [
      { name: "HTML", level: 3 },
      { name: "CSS / Sass", level: 3 },
      { name: "Tailwind CSS", level: 2 },
      { name: "アクセシビリティ", level: 3 },
    ],
  },
  {
    title: "JavaScript",
    items: [
      { name: "JavaScript", level: 3 },
      { name: "TypeScript", level: 2 },
      { name: "React / Next.js", level: 2 },
      { name: "GSAP", level: 3 },
    ],
  },
  {
    title: "CMS / Infra",
    items: [
      { name: "WordPress", level: 3 },
      { name: "microCMS", level: 2 },
      { name: "Sanity", level: 1 },
      { name: "Vercel / Netlify", level: 2 },
    ],
  },
  {
    title: "Tools / Design",
    items: [
      { name: "Git / GitHub", level: 3 },
      { name: "Figma", level: 3 },
      { name: "Photoshop", level: 2 },
      { name: "Claude Code / Cursor", level: 2 },
    ],
  },
];
