/**
 * About セクション。
 * ※ 経歴の正確な年、ポートレート写真、「What I'm looking for」の文章は本人に用意してもらう（CLAUDE.md 7章）
 */

export type AboutContent = {
  /** 1行ずつ。PC ではこの位置で改行 */
  heading: string[];
  /** 写真が用意できるまでは null（仮の枠を表示） */
  portrait: { src: string; alt: string } | null;
  timeline: { year: string; title: string; note?: string }[];
  lookingFor: string;
  personal: { label: string; body: string }[];
};

export const about: AboutContent = {
  heading: ["デザインを学び、", "いまはコードで形にしています。"],
  portrait: null,
  timeline: [
    {
      year: "Now",
      title: "制作会社 — フロントエンドエンジニア",
      note: "Webサイト・デジタルコンテンツの実装",
    },
    { year: "2012", title: "上京、Web制作の仕事へ" },
    {
      year: "—",
      title: "福岡デザイン専門学校 卒業",
      note: "グラフィック・Webデザインを学ぶ",
    },
  ],
  lookingFor:
    "実装だけで終わらず、「どう作るか」「どう改善するか」から関われるチームを探しています。Next.jsやヘッドレスCMSを使った開発、AIを活用した制作の効率化にも力を入れていきたいです。",
  personal: [
    {
      label: "Left-handed",
      body: "左投げ・左打ち・左蹴り。字と箸だけは右に矯正されました。",
    },
    {
      label: "Hobby",
      body: "SR400で下道ツーリング。漫画、ギター、サッカー観戦も。",
    },
    {
      label: "Type",
      body: "インドア派、猫派、夏ギライ。荒ぶることは少ないタイプです。",
    },
  ],
};
