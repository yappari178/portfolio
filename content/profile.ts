/**
 * プロフィールまわりの文言。差し替えはこのファイルだけで完結させる。
 * 画面側からは lib/content の getProfile() 経由で読む。
 * ※ いまは仮の値を含む（CLAUDE.md 7章）。「00年」などはワイヤーフレームの仮置き
 */
export const profile = {
  name: { en: "Taishi Inaba", ja: "稲葉 泰志" },
  role: "Frontend Engineer",
  roleNote: "with a background in design",
  location: "Tokyo, JP",
  /** 実務を始めた年月（"YYYY-MM"）。基本情報の Experience の年数はここから計算する */
  careerSince: "2012-03",

  links: {
    // 仮の値。本人の GitHub、このサイトのリポジトリ、職務経歴書 PDF（public/ に置く想定）に差し替える
    github: "https://github.com/yappari178",
    source: "https://github.com/yappari178/portfolio",
    resume: "/resume.pdf",
    email: "hello@example.com",
  },

  hero: {
    cornerLeft: "Portfolio 2026",
    // 後ろに「· Lighthouse 93–100」のような実測値が自動で付く（content/this-site.ts のスコアから）
    cornerRight: "Built with Next.js",
  },

  /** Profile セクション */
  intro: {
    /** 1行ずつ。PC ではこの位置で改行し、スマホでは続けて流す */
    statement: [
      "東京の制作会社でWebサイトの実装を担当している、",
      "フロントエンドエンジニアです。",
      "細部の違和感をひとつずつ減らし、",
      "自然に使える体験をつくることが好きです。",
    ],
    strengths: [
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
    ],
    /** 基本情報の一列。lines は改行して並べる、note は小さい補足 */
    facts: [
      { label: "Role", lines: ["Frontend Engineer"] },
      // {career} は careerSince から今日までの年月（例「14年8ヶ月」）に置き換わる
      { label: "Experience", lines: ["実務 {career}"], note: "Web制作会社" },
      { label: "Main stack", lines: ["HTML / CSS / JS", "WordPress"] },
      { label: "Location", lines: ["東京（リモート可）"] },
      { label: "Available", lines: ["2027.04〜"], note: "応相談" },
    ],
  },

  /** Contact セクション */
  contact: {
    heading: ["Thank you for", "visiting."],
    message: "カジュアル面談のご相談も歓迎です。お気軽にご連絡ください。",
  },
} as const;

export type Profile = typeof profile;
