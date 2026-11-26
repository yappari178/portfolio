import { Inter, JetBrains_Mono, Noto_Sans_JP } from "next/font/google";

/** 英字。opsz 軸を含め、見出しサイズでは Inter Display 相当の字形になる */
export const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * 和文。Google Fonts 側で unicode-range ごとに分割されているため、
 * 実際に使う文字のファイルだけが読み込まれる。サイズが大きいので preload はしない
 */
export const notoSansJp = Noto_Sans_JP({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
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
