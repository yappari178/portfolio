import type { Metadata, Viewport } from "next";
import { Customize } from "@/components/customize/Customize";
import { STORAGE_KEY as CUSTOMIZE_STORAGE_KEY } from "@/components/customize/settings";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { INSPECT_STORAGE_KEY } from "@/lib/inspect";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { cardo, inter, jetbrainsMono, shippori, zenKaku } from "./fonts";
import "../styles/tokens.css";
import "../styles/themes.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    // 下層（Case study）は「作品名 — Case study | Taishi Inaba」
    template: "%s | Taishi Inaba",
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Taishi Inaba",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "ja_JP",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#eceef0", // 既定の配色（デフォルト＝青灰）の最初の背景色
};

/*
 * 描画前に実行する小さなスクリプト。
 * - JS が使えることを <html data-js> で知らせる（サインの初期非表示・フェードイン用）
 * - 万一サインの再生が始まらなくても、一定時間後には必ず全体を表示する保険
 * - Inspect mode（Grid スイッチ）と、表示のカスタマイズの配色・動きを復元する（表示後に切り替わるちらつきを防ぐ）
 */
const bootScript = `(function(d){d.dataset.js="";setTimeout(function(){d.dataset.intro="done"},INTRO_FALLBACK_MS);try{if(localStorage.getItem(INSPECT_KEY)==="1")d.dataset.inspect="";var c=JSON.parse(localStorage.getItem(CUSTOMIZE_KEY)||"{}");if(c.palette==="ink"||c.palette==="dark")d.dataset.palette=c.palette;if(c.motion==="relaxed"||c.motion==="slow")d.dataset.motion=c.motion}catch(e){}})(document.documentElement)`;
// サインの再生は約 3.5 秒。回線や端末が遅くても再生中に割り込まないよう余裕を取る
const INTRO_FALLBACK_MS = 9000;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${zenKaku.variable} ${shippori.variable} ${cardo.variable} ${jetbrainsMono.variable}`}
      // bootScript が data-js / data-intro を付けるため、<html> の属性差分の警告は抑える
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: bootScript
              .replace("INTRO_FALLBACK_MS", String(INTRO_FALLBACK_MS))
              .replace("INSPECT_KEY", JSON.stringify(INSPECT_STORAGE_KEY))
              .replace("CUSTOMIZE_KEY", JSON.stringify(CUSTOMIZE_STORAGE_KEY)),
          }}
        />
      </head>
      <body>
        {children}
        <SmoothScroll />
        <RevealObserver />
        {/* 表示のカスタマイズ（配色・動き） */}
        <Customize />
      </body>
    </html>
  );
}
