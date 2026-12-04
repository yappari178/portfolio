/**
 * Expertise セクション：強み（どう仕事をするか）と、スキル一覧。
 * スキルのレベルは 3 段階（盛らないこと。CLAUDE.md 7章）。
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

/** 強み 3 つ（2026-12-04 に Profile から Expertise へ移した） */
export const strengths = [
  {
    title: "デザインの意図を汲んだ実装",
    body: "デザイン専門学校の出身。余白や文字組み、動きの速度まで、デザイナーの意図を理解して再現します。",
  },
  {
    title: "運用まで見据えたコード",
    body: "公開時だけでなく、その後の改修や更新のしやすさを考えて、保守性と拡張性のある構成で組みます。",
  },
  {
    title: "気づかれない部分の改善",
    body: "表示速度や操作感、アクセシビリティなど、目立たないけれど体験を左右する部分を継続的に整えます。",
  },
] as const;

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
