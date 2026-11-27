/**
 * 作品データ（Selected Works の代表作と、その他の実績リスト）。
 * ※ いまはすべてワイヤーフレームの仮の値。本人に用意してもらう（CLAUDE.md 7章）
 * 画像・動画は URL 文字列で持つ（CMS 移行時はメディア URL に置き換える）
 */

export type Kpi = {
  /** 改善前。無ければ改善後の値だけを出す */
  before?: string;
  after: string;
  label: string;
};

export type WorkLink = {
  label: string;
  href: string;
};

export type Work = {
  slug: string;
  /** 「Corporate site」など */
  category: string;
  year: string;
  title: string;
  /** 1〜2行の概要 */
  lead: string;
  role?: string;
  stack: string[];
  /** 期間・体制 */
  period?: string;
  /** Challenge / Approach / Point などの追加の行 */
  notes: { label: string; body: string }[];
  kpis: Kpi[];
  /** ブラウザ枠の画面。video が無いうちは仮の枠を表示 */
  media: {
    /** ブラウザ枠のアドレスバーに出す文字 */
    address: string;
    /** 幅 / 高さ（省略時 16 / 11） */
    aspect?: string;
    video?: { src: string; poster?: string };
    /** 仮の枠に出す文字 / 動画の説明 */
    label: string;
  };
  /** Design / Code 切り替えで出す実装コードの抜粋。無ければ切り替えを出さない */
  code?: {
    filename: string;
    lang: "tsx" | "ts" | "css" | "php" | "js";
    source: string;
  };
  /** Live site・Demo・GitHub など外部リンク */
  links: WorkLink[];
  /** Case study（/works/[slug] のパネル）。無ければ「Case study →」を出さない */
  caseStudy?: CaseStudy;
};

/** Before / After の片側 */
export type Shot = {
  /** 画像 URL。null の間は仮の枠 */
  image: string | null;
  alt: string;
  /** 右下に出す数値など（例「Performance 00」） */
  value?: string;
};

/**
 * Case study の中身。面接で聞かれる流れと同じ「課題 → 工夫 → 結果 → 学び」の順に書く
 */
export type CaseStudy = {
  /** 2〜3行の概要。どんなサイトで、自分がどこを担当したか */
  lead: string;
  /** 見出し下の4項目（Role / Team / Period / Stack）。改行は配列で */
  meta: { label: string; lines: string[] }[];
  challenge: string;
  approach: {
    body: string;
    code?: Work["code"];
    beforeAfter?: { before: Shot; after: Shot };
  };
  result: { kpis: Kpi[]; body?: string };
  learnings: string;
};

export type OtherWork = {
  year: string;
  title: string;
  stack: string[];
  role: string;
  /** 公開サイトの URL。NDA の案件は null */
  url: string | null;
  /** ホバー時に出すサムネイル（PC のみ）。null の間は仮の枠 */
  thumbnail: string | null;
};

export const works: Work[] = [
  {
    slug: "project-one",
    category: "Corporate site",
    year: "2025",
    title: "Project Title One",
    lead: "案件の概要と、実装で工夫した点が1〜2行で入ります。",
    role: "フロントエンド実装（全ページ）、CMS構築",
    stack: ["Next.js", "TypeScript", "microCMS", "Vercel"],
    period: "3ヶ月 / エンジニア2名体制",
    notes: [
      { label: "Challenge", body: "画像が多く、スマホでの表示が重い" },
      { label: "Approach", body: "画像の最適化と遅延読み込み、演出の軽量化" },
    ],
    kpis: [
      { before: "00", after: "00", label: "Lighthouse Performance" },
      { after: "0.0s", label: "LCP（改善後）" },
    ],
    media: {
      address: "project-one.example.com",
      label: "Screen recording — autoplay, muted",
    },
    code: {
      filename: "components/LazyImage.tsx",
      lang: "tsx",
      source: `// 仮のコード抜粋。実際の案件のコードに差し替える
import Image from "next/image";

export function LazyImage({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      sizes="(min-width: 1024px) 50vw, 100vw"
      loading="lazy"
    />
  );
}`,
    },
    links: [{ label: "Live site", href: "https://example.com/" }],
    caseStudy: {
      lead: "案件の概要が2〜3行で入ります。どんなサイトで、自分がどこを担当したのかを簡潔に。",
      meta: [
        { label: "Role", lines: ["フロントエンド実装", "CMS構築"] },
        { label: "Team", lines: ["Director 1 / Designer 1", "Engineer 2"] },
        { label: "Period", lines: ["3ヶ月"] },
        {
          label: "Stack",
          lines: ["Next.js / TypeScript", "microCMS / Vercel"],
        },
      ],
      challenge:
        "どんな課題があったのかが入ります。例：写真の多いサイトで、スマホで開いたときの表示が遅く、離脱が多かった。",
      approach: {
        body: "どう考えて、何をしたのかが入ります。例：画像を次世代フォーマットに変え、画面外の画像は遅延読み込みに。重いアニメーションはCSSに置き換えた。",
        code: {
          filename: "lazy-video.ts",
          lang: "ts",
          source: `// 画面に入ったときだけ動画を読み込む
const io = new IntersectionObserver(([e]) => {
  if (e.isIntersecting) video.src = video.dataset.src;
});`,
        },
        beforeAfter: {
          before: { image: null, alt: "改善前の画面", value: "Performance 00" },
          after: { image: null, alt: "改善後の画面", value: "Performance 00" },
        },
      },
      result: {
        kpis: [
          {
            before: "00",
            after: "00",
            label: "Lighthouse Performance（モバイル）",
          },
          { after: "0.0s", label: "LCP（改善後）" },
          { after: "−00%", label: "直帰率" },
        ],
      },
      learnings:
        "この案件で学んだことや、次に活かしたいことが入ります。うまくいかなかった点も正直に書くと、面接での会話につながる。",
    },
  },
  {
    slug: "project-two",
    category: "Recruit site",
    year: "2024",
    title: "Project Title Two",
    lead: "案件の概要と、実装で工夫した点が1〜2行で入ります。",
    role: "実装、WordPressテーマ開発",
    stack: ["WordPress", "PHP", "Sass", "GSAP"],
    notes: [
      {
        label: "Point",
        body: "ブロックエディタのカスタマイズで、更新作業を効率化",
      },
    ],
    kpis: [],
    media: {
      address: "project-two.example.com",
      label: "Screen recording",
    },
    code: {
      filename: "functions.php",
      lang: "php",
      source: `<?php
// 仮のコード抜粋。実際の案件のコードに差し替える
add_action('init', function () {
  register_block_type(__DIR__ . '/blocks/interview');
});`,
    },
    links: [{ label: "Live site", href: "https://example.com/" }],
    caseStudy: {
      lead: "案件の概要が2〜3行で入ります。どんなサイトで、自分がどこを担当したのかを簡潔に。",
      meta: [
        { label: "Role", lines: ["実装", "WordPressテーマ開発"] },
        { label: "Team", lines: ["Director 1 / Designer 1", "Engineer 1"] },
        { label: "Period", lines: ["2ヶ月"] },
        { label: "Stack", lines: ["WordPress / PHP", "Sass / GSAP"] },
      ],
      challenge: "どんな課題があったのかが入ります。",
      approach: {
        body: "どう考えて、何をしたのかが入ります。",
      },
      result: {
        kpis: [{ after: "00%", label: "更新作業の時間（削減）" }],
      },
      learnings: "この案件で学んだことや、次に活かしたいことが入ります。",
    },
  },
  {
    slug: "project-three",
    category: "Personal project",
    year: "2026",
    title: "Project Title Three",
    lead: "個人開発・技術検証。業務では触れない技術への取り組みを見せる枠です。",
    stack: ["React", "Sanity", "Claude Code"],
    notes: [],
    kpis: [],
    media: {
      address: "localhost:3000",
      aspect: "15 / 8",
      label: "Demo — Personal project",
    },
    links: [
      { label: "Demo", href: "https://example.com/" },
      { label: "GitHub", href: "https://github.com/" },
    ],
  },
];

export const otherWorks: OtherWork[] = [
  {
    year: "2025",
    title: "コーポレートサイト",
    stack: ["WordPress", "JavaScript"],
    role: "実装・CMS構築",
    url: "https://example.com/",
    thumbnail: null,
  },
  {
    year: "2025",
    title: "キャンペーンLP",
    stack: ["HTML/CSS", "GSAP"],
    role: "実装・アニメーション",
    url: null,
    thumbnail: null,
  },
  {
    year: "2024",
    title: "採用サイト",
    stack: ["Astro", "TypeScript"],
    role: "実装",
    url: "https://example.com/",
    thumbnail: null,
  },
  {
    year: "2024",
    title: "サイトの表示速度改善",
    stack: ["Performance"],
    role: "調査・改善提案・実装",
    url: null,
    thumbnail: null,
  },
];
