/**
 * サイトの絶対 URL（OGP・sitemap・canonical 用）。
 * 独自ドメインにしたら NEXT_PUBLIC_SITE_URL を設定する。未設定なら Vercel の本番 URL、ローカルでは localhost
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_NAME = "Taishi Inaba — Frontend Engineer";
export const SITE_DESCRIPTION =
  "Frontend Engineer — with a background in design. 東京の制作会社で Web サイトの実装を担当している、稲葉 泰志のポートフォリオです。";
