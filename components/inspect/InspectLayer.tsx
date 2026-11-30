"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  getInspect,
  getInspectServer,
  subscribeInspect,
} from "@/lib/inspect-store";
import styles from "./InspectLayer.module.css";

/**
 * Inspect mode（Grid スイッチ オン）の重ね表示。PC（1024px 以上）のみ。
 * - 12カラムのグリッド線と、左右マージン・ガターの値
 * - 右上のパネル：ビューポート、グリッド、基本単位、フォント、色
 * - data-spec を付けた要素の注釈。数値は書き写しではなく、その場で getComputedStyle から読む
 *   data-spec="font"   … 書体 / ウェイト / サイズ / 行間
 *   data-spec="border" … 上罫線の太さと色
 *   data-spec="space"  … padding-top / padding-bottom / margin-top の高さ
 */
export function InspectLayer() {
  const on = useSyncExternalStore(
    subscribeInspect,
    getInspect,
    getInspectServer,
  );
  return on ? <Inspect /> : null;
}

type Box = { x: number; y: number; w: number; h: number; label: string };
type Gap = { x: number; y: number; h: number; label: string };
type Metrics = {
  vw: number;
  vh: number;
  cols: number;
  gap: number;
  margin: number;
};

const px = (v: string) => Math.round(parseFloat(v) * 10) / 10;

/** next/font の書体名（"Inter", "Inter Fallback" など）から先頭の名前だけ */
const familyName = (v: string) =>
  v
    .split(",")[0]
    .replace(/["']/g, "")
    .replace(/^__|_[0-9a-f]{6,}$/g, "")
    .trim();

/** rgb(20, 20, 20) → #141414 */
function hex(color: string) {
  const m = color.match(/\d+(\.\d+)?/g);
  if (!m) return color;
  return (
    "#" +
    m
      .slice(0, 3)
      .map((n) => Math.round(Number(n)).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function measure() {
  const boxes: Box[] = [];
  const gaps: Gap[] = [];
  document.querySelectorAll<HTMLElement>("[data-spec]").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return;
    const cs = getComputedStyle(el);
    const x = r.left + window.scrollX;
    const y = r.top + window.scrollY;
    const kinds = (el.dataset.spec ?? "").split(" ");

    if (kinds.includes("font")) {
      const size = parseFloat(cs.fontSize);
      const lh = parseFloat(cs.lineHeight);
      const lhText = Number.isNaN(lh)
        ? cs.lineHeight
        : String(Math.round((lh / size) * 100) / 100);
      boxes.push({
        x,
        y,
        w: r.width,
        h: r.height,
        label: `${familyName(cs.fontFamily)} ${cs.fontWeight} / ${px(cs.fontSize)}px / lh ${lhText}`,
      });
    }
    if (kinds.includes("border")) {
      boxes.push({
        x,
        y,
        w: r.width,
        h: r.height,
        label: `border-top ${px(cs.borderTopWidth)}px ${hex(cs.borderTopColor)}`,
      });
    }
    if (kinds.includes("space")) {
      // 線は要素の左から少し内側に引く
      const lx = x + Math.min(150, r.width * 0.12);
      const pt = parseFloat(cs.paddingTop);
      const pb = parseFloat(cs.paddingBottom);
      const mt = parseFloat(cs.marginTop);
      if (mt >= 8)
        gaps.push({ x: lx, y: y - mt, h: mt, label: `${px(cs.marginTop)}px` });
      if (pt >= 8)
        gaps.push({ x: lx, y, h: pt, label: `${px(cs.paddingTop)}px` });
      if (pb >= 8)
        gaps.push({
          x: lx,
          y: y + r.height - pb,
          h: pb,
          label: `${px(cs.paddingBottom)}px`,
        });
    }
  });
  return { boxes, gaps };
}

function Inspect() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [marks, setMarks] = useState<ReturnType<typeof measure>>({
    boxes: [],
    gaps: [],
  });

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const grid = gridRef.current;
        if (grid) {
          const cs = getComputedStyle(grid);
          setMetrics({
            vw: window.innerWidth,
            vh: window.innerHeight,
            cols: cs.gridTemplateColumns.split(" ").length,
            gap: px(cs.columnGap),
            margin: px(cs.paddingLeft),
          });
        }
        setMarks(measure());
      });
    };
    update();
    // 画像の読み込みやフォントの差し替えで高さが変わったときも測り直す
    const ro = new ResizeObserver(update);
    ro.observe(document.body);
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className={styles.root} aria-hidden="true">
      {/* グリッド線（画面に固定） */}
      <div className={styles.fixed}>
        <div ref={gridRef} className={styles.grid}>
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        {metrics && (
          <div className={styles.gridTags}>
            <span className={styles.tag}>margin {metrics.margin}px</span>
            <span className={styles.tag}>
              {metrics.cols} col · gap {metrics.gap}px
            </span>
          </div>
        )}
      </div>

      {/* 右上のパネル */}
      {metrics && (
        <dl className={styles.panel}>
          <dt className={styles.panelTitle}>Inspect mode</dt>
          <dd>
            Viewport {metrics.vw} × {metrics.vh}
          </dd>
          <dd>
            Grid {metrics.cols} col / {metrics.gap} gap
          </dd>
          <dd>Margin {metrics.margin}px</dd>
          <dd>Base unit 8px</dd>
          <dd>Font Cardo · Shippori Mincho</dd>
          <dd>Text Inter · Zen Kaku Gothic New</dd>
          <dd>Color #141414 / #FBFBFA</dd>
          <dd className={styles.panelNote}>
            数値は表示中の CSS から計算しています
          </dd>
        </dl>
      )}

      {/* 要素の注釈（ページと一緒にスクロール） */}
      {marks.boxes.map((b, i) => (
        <div
          key={`b${i}`}
          className={styles.box}
          style={{ left: b.x, top: b.y, width: b.w, height: b.h }}
        >
          <span className={`${styles.tag} ${styles.boxTag}`}>{b.label}</span>
        </div>
      ))}
      {marks.gaps.map((g, i) => (
        <div
          key={`g${i}`}
          className={styles.gap}
          style={{ left: g.x, top: g.y, height: g.h }}
        >
          <span className={`${styles.tag} ${styles.gapTag}`}>↕ {g.label}</span>
        </div>
      ))}
    </div>
  );
}
