import { Cardo, Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";

/** 英字。opsz 軸を含め、見出しサイズでは Inter Display 相当の字形になる */
export const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * 2026-11-30 決定：英文の大きい文字は Cardo、和文の大きい文字は しっぽり明朝、和文の本文は Zen Kaku Gothic New。
 * shhh.jp と同じ考え方で、明朝・セリフは大きく見せる場所だけに使い、小さい本文はゴシックにして読みやすさを保つ。
 *
 * 和文はサイトで使っている文字だけに絞って自前で持つ（next/font/google だと unicode-range で細かく分割され、
 * 描画を止める CSS とリクエスト数が大きくなるため）。文言を変えたら `npm run fonts:subset` で作り直す
 * （ビルド前の `fonts:check` が足りない文字を知らせる）。
 * 一番上（ヒーロー）では使わないので、どれも先読み（preload）しない
 */

/** 和文の本文 */
export const zenKaku = localFont({
  // 和文はすべて 400 で組む（「静かなミニマル」。500 のファイルを持たないぶん軽くなる）
  src: "./fonts/ZenKakuGothicNew-Regular-subset.woff2",
  weight: "400",
  variable: "--font-zen-kaku",
  display: "swap",
  preload: false,
  // 和文の代わりの字形はヒラギノなど（tokens.css）。Arial ベースの自動調整は合わないので使わない
  adjustFontFallback: false,
});

/** 和文の大きい文字（自己紹介の文章・見出しなど） */
export const shippori = localFont({
  src: "./fonts/ShipporiMincho-Regular-subset.woff2",
  weight: "400",
  variable: "--font-shippori",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

/** 英文の大きい文字（セクションの見出し・作品タイトルなど） */
export const cardo = Cardo({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cardo",
  display: "swap",
  preload: false,
});

/** 番号・年号・技術チップ */
export const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});
