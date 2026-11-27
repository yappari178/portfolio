import type { NextConfig } from "next";

/** フッターの「Last updated」。ビルドした日（日本時間）を YYYY.MM.DD で埋め込む */
const lastUpdated = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
})
  .format(new Date())
  .replaceAll("/", ".");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  env: {
    LAST_UPDATED: lastUpdated,
  },
};

export default nextConfig;
