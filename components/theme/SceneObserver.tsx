"use client";

import { useEffect } from "react";

/**
 * 画面の中央に来たセクションの data-tone を <html data-tone> に移す（色は styles/themes.css）。
 * lab と同じ考え方：セクションの境目が画面中央を通り過ぎたところで、ページ全体の色がゆっくり切り替わる
 */
export function SceneObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const sections = document.querySelectorAll<HTMLElement>("[data-tone]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const tone = (entry.target as HTMLElement).dataset.tone;
          if (tone === "1") delete root.dataset.tone;
          else if (tone) root.dataset.tone = tone;
        });
      },
      // 画面の上下 50% を除いた「中央の線」に触れたときだけ反応する
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      delete root.dataset.tone;
    };
  }, []);

  return null;
}
