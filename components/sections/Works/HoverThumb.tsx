"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Placeholder } from "@/components/ui/Placeholder/Placeholder";
import styles from "./Works.module.css";

type Item = { title: string; thumbnail: string | null };

/** マウス操作の PC だけで有効にする */
const QUERY = "(hover: hover) and (pointer: fine) and (min-width: 1024px)";

/**
 * その他の実績リスト：行にホバーするとサムネイルがカーソルに追従する（PC のみ）。
 * 行はサーバーで描画した children。各行の `data-thumb-index` でどのサムネイルを出すかを決める。
 * 位置は state を使わず style を直接書き換える（再描画しない）
 */
export function HoverThumb({
  items,
  children,
}: {
  items: Item[];
  children: ReactNode;
}) {
  const [active, setActive] = useState<number | null>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const enabled = useRef(false);
  const reduce = useRef(false);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      enabled.current = mq.matches;
      reduce.current = rm.matches;
      if (!mq.matches) setActive(null);
    };
    update();
    mq.addEventListener("change", update);
    rm.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      rm.removeEventListener("change", update);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const apply = () => {
    const el = thumbRef.current;
    if (!el) return;
    const { x, y } = current.current;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  // 少し遅れてついてくる（reduced-motion のときはカーソル位置にそのまま）
  const tick = () => {
    const c = current.current;
    const t = target.current;
    c.x += (t.x - c.x) * 0.2;
    c.y += (t.y - c.y) * 0.2;
    apply();
    if (Math.abs(t.x - c.x) > 0.5 || Math.abs(t.y - c.y) > 0.5) {
      raf.current = requestAnimationFrame(tick);
    } else {
      raf.current = 0;
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!enabled.current || e.pointerType !== "mouse") return;
    const row = (e.target as HTMLElement).closest<HTMLElement>(
      "[data-thumb-index]",
    );
    const index = row ? Number(row.dataset.thumbIndex) : null;

    target.current = { x: e.clientX, y: e.clientY };
    if (active === null || reduce.current) {
      // 出し始めはカーソル位置から
      current.current = { ...target.current };
      apply();
    } else if (!raf.current) {
      raf.current = requestAnimationFrame(tick);
    }
    if (index !== active) setActive(index);
  };

  const onPointerLeave = () => setActive(null);

  const item = active === null ? null : items[active];

  return (
    <div onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      {children}
      <div
        ref={thumbRef}
        className={styles.thumb}
        data-visible={item ? "" : undefined}
        aria-hidden="true"
      >
        {/* 表示中のものだけ描画する（全サムネイルを最初から読み込まない） */}
        {item &&
          (item.thumbnail ? (
            <Image src={item.thumbnail} alt="" fill sizes="220px" />
          ) : (
            <Placeholder label={item.title} className={styles.fill} />
          ))}
      </div>
    </div>
  );
}
