"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster?: string;
  label: string;
  className?: string;
};

/**
 * 画面録画。画面に近づいたときに初めて src を入れて読み込み、見えている間だけ再生する。
 * ミュート・ループ・playsinline。prefers-reduced-motion のときは自動再生せずコントロールを出す。
 * Code 表示に切り替えて非表示（display: none）になったときも、交差しなくなるので止まる
 */
export function LazyVideo({ src, poster, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    video.muted = true;
    if (reduce) video.controls = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.getAttribute("src")) video.src = src;
          if (!reduce) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      // 少し手前から読み込み始める
      { rootMargin: "200px 0px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}
