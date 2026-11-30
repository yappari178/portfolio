"use client";

import { useEffect } from "react";

/**
 * data-reveal を付けた要素が画面に入ったら、is-revealed を付けて表示する（見た目は globals.css）。
 * - 一度表示したらそのまま（スクロールで戻っても隠し直さない）
 * - 後から追加された要素（Case study パネルの中身など）も拾う
 * - JS が無い・動きを減らす設定のときは、CSS 側で最初から表示している
 */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        });
      },
      // 画面の下から 10% 入ったところで動き出す
      { rootMargin: "0px 0px -10% 0px" },
    );

    const scan = () =>
      document
        .querySelectorAll("[data-reveal]:not(.is-revealed)")
        .forEach((el) => io.observe(el));
    scan();

    let queued = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(queued);
      queued = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(queued);
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return null;
}
