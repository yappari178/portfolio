import { Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";

/** 英字。opsz 軸を含め、見出しサイズでは Inter Display 相当の字形になる */
export const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * 和文。サイトで使っている文字だけに絞った Noto Sans JP（可変フォント、ウェイト 400〜500）。
 * next/font/google だと unicode-range で約120分割され、描画を止める CSS とリクエスト数が大きくなるため自前で持つ。
 * 文言を変えたら `npm run fonts:subset` で作り直す（ビルド前の `fonts:check` が足りない文字を知らせる）
 */
export const notoSansJp = localFont({
  src: "./fonts/NotoSansJP-subset.woff2",
  weight: "400 500",
  variable: "--font-noto-sans-jp",
  display: "swap",
  // 和文の代わりの字形はヒラギノなど（tokens.css）。Arial ベースの自動調整は合わないので使わない
  adjustFontFallback: false,
});

/** 番号・年号・技術チップ */
export const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});
