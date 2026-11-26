"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
 * 再生ロジックは assets/signature-animation.html の <script> をそのまま移植している。
 * サインは「書かれる時刻」ごとに細かいピースに分割されており、
 * 線が交差する部分のインクは先にそこを通るピースだけが持っているため、
 * あとから通る線が先に見えてしまうことはない。
 */
const SPEED = 1.6; // ペンの速さ (px / ms)
const GAP = 140; // ストロークの間の「ペンを持ち上げる」時間 (ms)
const MIN = 90; // 1ストロークの最短時間 (ms)
const START_DELAY = 300; // 再生開始までの間 (ms)
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

type Piece = { el: SVGPathElement; len: number; from: number; last: number };
type Stroke = { pieces: Piece[]; length: number; start: number; dur: number };

/** 書き終わった（または再生しない）ことを <html data-intro="done"> で知らせる。ヘッダー等のフェードインが参照する */
function markIntroDone() {
  document.documentElement.dataset.intro = "done";
}

// ページを読み込んでから1回だけ再生する（画面遷移で再マウントされても繰り返さない）
let hasPlayed = false;

function setPiece(pc: Piece, shown: number) {
  const v = Math.min(pc.len, Math.max(0, shown));
  if (v === pc.last) return;
  pc.last = v;
  pc.el.style.strokeDasharray = `${pc.len} ${pc.len + 50}`;
  // 0 のときは丸いキャップも出ないよう完全に隠す
  pc.el.style.strokeDashoffset = String(v <= 0 ? -(pc.len + 25) : pc.len - v);
  pc.el.style.visibility = v <= 0 ? "hidden" : "visible";
}

export function SignatureAnimator({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const pens = root.querySelectorAll<SVGPathElement>("[data-pen]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (hasPlayed || reduced) {
      // 完成形を表示
      pens.forEach((p) => (p.style.visibility = "visible"));
      markIntroDone();
      return;
    }
    hasPlayed = true;

    // ピースをストロークごとにまとめ、ストローク内での開始位置を計算
    const strokes: Stroke[] = [];
    pens.forEach((el) => {
      const s = Number(el.dataset.s);
      const len = el.getTotalLength();
      const st = strokes[s] ?? (strokes[s] = { pieces: [], length: 0, start: 0, dur: 0 });
      st.pieces.push({ el, len, from: st.length, last: -1 });
      st.length += len;
    });

    let t = START_DELAY;
    strokes.forEach((st) => {
      st.pieces.forEach((pc) => {
        pc.last = -1;
        setPiece(pc, 0);
      });
      st.start = t;
      st.dur = Math.max(MIN, st.length / SPEED);
      t += st.dur + GAP;
    });

    let raf = 0;
    let finished = false;
    const t0 = performance.now();
    const tick = () => {
      const elapsed = performance.now() - t0;
      let done = true;
      strokes.forEach((st) => {
        const k = Math.min(1, Math.max(0, (elapsed - st.start) / st.dur));
        if (k < 1) done = false;
        const pos = st.length * ease(k);
        st.pieces.forEach((pc) => setPiece(pc, k >= 1 ? pc.len : pos - pc.from));
      });
      if (done) {
        finished = true;
        markIntroDone();
      } else {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      // 途中で外れた場合（開発時の StrictMode の二重実行を含む）は、次のマウントで最初から再生する
      if (!finished) hasPlayed = false;
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
