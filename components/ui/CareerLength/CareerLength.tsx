"use client";

import { useEffect, useState } from "react";

/**
 * since（"YYYY-MM"）から now までの年月を「14年8ヶ月」の形にする。
 * 開始月を 0 ヶ月目として数える（2012-03 → 2026-11 は 14年8ヶ月）
 */
export function careerText(since: string, now: Date): string {
  const [y, m] = since.split("-").map(Number);
  const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return rest ? `${years}年${rest}ヶ月` : `${years}年`;
}

/**
 * 実務年数の表示。
 * ページを書き出した日（ビルド日）で計算した値をまず出し、見る人のブラウザで開いた日の値に計算し直す
 * （しばらく公開し直さなくても、常にその日時点の年月になる）
 */
export function CareerLength({ since }: { since: string }) {
  const [text, setText] = useState(() =>
    careerText(since, new Date(process.env.BUILD_DATE ?? Date.now())),
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 表示する日の値に合わせ直すのは初回だけ
    setText(careerText(since, new Date()));
  }, [since]);

  // ビルド日と閲覧日で値が違うことがあるので、差分の警告は抑える
  return <span suppressHydrationWarning>{text}</span>;
}
