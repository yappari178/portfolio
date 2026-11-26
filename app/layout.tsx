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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${notoSansJp.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
