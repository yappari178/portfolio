/**
 * 03 This Site：このサイト自体の解説（サインのアニメーションの作り方）
 */

export type ThisSiteContent = {
  /** 1行ずつ。PC はこの位置で改行 */
  statement: string[];
  body: string;
  /** サインができるまでの4工程 */
  steps: { title: string; body: string; image: string; alt: string }[];
  /** 実装コードの抜粋（components/Signature/SignatureAnimator.tsx から） */
  code: { filename: string; lang: "ts"; source: string };
  /**
   * Lighthouse（モバイル）のスコア。null の間は「—」を表示する。
   * ※ 公開後に実測した値を入れること（CLAUDE.md 2章：書く数字は実測に合わせる）
   */
  lighthouse: {
    measuredAt: string | null;
    scores: { label: string; value: number | null }[];
  };
  stack: string[];
};

export const thisSite: ThisSiteContent = {
  statement: ["このサイト自体も、", "ひとつの作品です。"],
  body: "冒頭のサインは、手書きの画像から線の骨格と書き順を割り出し、SVGで1画ずつ描いています。線が交差する部分で次の線が先に見えないよう、インクを「書かれる順番」で細かく分けて表示しています。",
  steps: [
    {
      title: "手書きのサイン",
      body: "スキャンした画像から開始",
      image: "/this-site/pipe-1.png",
      alt: "紙に書いたサインをスキャンした画像",
    },
    {
      title: "線の骨格を抽出",
      body: "中心線を取り出して、つながりを解析",
      image: "/this-site/pipe-2.png",
      alt: "サインの線の上に、取り出した細い中心線を重ねた画像",
    },
    {
      title: "書き順を決める",
      body: "交差を判定し、1画ずつのパスに",
      image: "/this-site/pipe-3.png",
      alt: "中心線に進む向きの矢印と、書く順番の番号を付けた画像",
    },
    {
      title: "SVGマスクで描画",
      body: "ペンの動きに合わせてインクを表示",
      image: "/this-site/pipe-4.png",
      alt: "SVG のマスクで、サインが途中まで書かれた状態",
    },
  ],
  code: {
    filename: "components/Signature/SignatureAnimator.tsx",
    lang: "ts",
    source: `// 画ごとの長さに合わせて時間を割り当て、ペンの速さを一定に保つ
strokes.forEach((st) => {
  st.start = t;
  st.dur = Math.max(min, st.length / speed);
  t += st.dur + gap;
});

// 毎フレーム：画の中での進み具合（0〜1）に緩急をつけ、
// その位置までのインクのピースを表示する
const k = Math.min(1, Math.max(0, (elapsed - st.start) / st.dur));
const pos = st.length * ease(k);
st.pieces.forEach((pc) => setPiece(pc, k >= 1 ? pc.len : pos - pc.from));`,
  },
  lighthouse: {
    // 本番（Vercel）のトップページを Lighthouse 12・モバイル設定で3回測った中央値
    measuredAt: "2026.12.02",
    scores: [
      { label: "Performance", value: 90 },
      { label: "Accessibility", value: 100 },
      { label: "Best Practices", value: 100 },
      { label: "SEO", value: 100 },
    ],
  },
  stack: ["Next.js", "TypeScript", "CSS Modules", "Vercel"],
};
