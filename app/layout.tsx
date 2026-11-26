import type { Metadata, Viewport } from "next";
import { inter, jetbrainsMono, notoSansJp } from "./fonts";
import "../styles/tokens.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Taishi Inaba — Frontend Engineer",
  description:
    "Frontend Engineer — with a background in design. 東京の制作会社で Web サイトの実装を担当している、稲葉 泰志のポートフォリオです。",
};

export const viewport: Viewport = {
  themeColor: "#fbfbfa",
};

/*
 * 描画前に JS が使えることを <html data-js> で知らせる（サインの初期非表示・フェードイン用）。
 * 万一サインの再生が始まらなくても、一定時間後には必ず全体を表示する保険を入れておく
 */
const bootScript = `document.documentElement.dataset.js="";setTimeout(function(){document.documentElement.dataset.intro="done"},INTRO_FALLBACK_MS)`;
// サインの再生は約 4.6 秒。回線や端末が遅くても再生中に割り込まないよう余裕を取る
const INTRO_FALLBACK_MS = 9000;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${notoSansJp.variable} ${jetbrainsMono.variable}`}
      // bootScript が data-js / data-intro を付けるため、<html> の属性差分の警告は抑える
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: bootScript.replace("INTRO_FALLBACK_MS", String(INTRO_FALLBACK_MS)),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
