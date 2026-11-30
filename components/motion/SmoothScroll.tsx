"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import {
  getMotion,
  MOTION_EVENT,
  prefersReducedMotion,
  SCROLL,
} from "@/lib/motion";

/** アンカーリンクで移動するときの緩急（ゆっくり動き出し、長く減速して止まる） */
const easeInOutQuart = (t: number) =>
  t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2;

/**
 * 慣性スクロール（Lenis）と、ページ内リンクのゆっくりした移動。
 * - スピード 2・3 のときだけ、マウスホイール・トラックパッドに慣性を付ける（1 はブラウザ標準）。タッチ端末は OS の自然なスクロールのまま
 * - prefers-reduced-motion のときは何もしない（ブラウザ標準のスクロール）
 * - モーダル（<dialog>）が開いている間は止め、中のスクロールはブラウザに任せる
 * - ページ内リンクは自前で処理し（ヘッダーの高さぶんの余白は html の scroll-padding-top を Lenis が読む）、キーボードで押したときは移動先にフォーカスも移す
 *   （Lenis の anchors に任せると、スキップリンクなどでフォーカスが移らない）
 */
export function SmoothScroll() {
  useEffect(() => {
    let lenis: Lenis | null = null;

    const start = () => {
      const level = getMotion();
      if (lenis || prefersReducedMotion() || level === "native") return;
      lenis = new Lenis({
        lerp: SCROLL[level].lerp,
        wheelMultiplier: SCROLL[level].wheel,
        autoRaf: true,
        // モーダルの中はブラウザ標準のスクロール
        prevent: (node) => !!node.closest("dialog"),
      });
    };
    const stop = () => {
      lenis?.destroy();
      lenis = null;
    };
    start();

    // モーダルが開いている間は止める（背景のページが動かないように）
    const syncDialogs = () => {
      if (!lenis) return;
      if (document.querySelector("dialog[open]")) lenis.stop();
      else lenis.start();
    };
    const mo = new MutationObserver(syncDialogs);
    mo.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });

    // 表示のカスタマイズで動きを切り替えたとき
    const onMotion = () => {
      // 段階が変わったら作り直す（慣性の強さが変わるため）
      stop();
      start();
    };
    window.addEventListener(MOTION_EVENT, onMotion);

    // ページ内リンク
    const onClick = (e: MouseEvent) => {
      if (!lenis || e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>(
        'a[href*="#"]',
      );
      if (!link) return;
      const url = new URL(link.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(
        decodeURIComponent(url.hash.slice(1)),
      );
      if (!target) return;

      e.preventDefault();
      // e.detail === 0 はキーボード（Enter）で押されたとき
      const byKeyboard = e.detail === 0;
      history.pushState(null, "", url.hash);
      lenis.scrollTo(target, {
        duration: SCROLL[getMotion() === "slow" ? "slow" : "relaxed"].anchor,
        easing: easeInOutQuart,
        force: true, // メニューを閉じた直後でも動かす
        onComplete: () => {
          if (!byKeyboard) return;
          if (!target.hasAttribute("tabindex"))
            target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        },
      });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener(MOTION_EVENT, onMotion);
      mo.disconnect();
      stop();
    };
  }, []);

  return null;
}
