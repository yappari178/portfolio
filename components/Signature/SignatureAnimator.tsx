"use client";

import { useContext, useEffect, useRef, type ReactNode } from "react";
import {
  DEFAULT_TIMING,
  EASINGS,
  READY_EVENT,
  REPLAY_EVENT,
  type SignatureTiming,
} from "./timing";
import { TimingOverrideContext } from "./TimingOverride";

/*
 * 再生ロジックは assets/signature-animation.html の <script> をそのまま移植している。
 * サインは「書かれる時刻」ごとに細かいピースに分割されており、
 * 線が交差する部分のインクは先にそこを通るピースだけが持っているため、
 * あとから通る線が先に見えてしまうことはない。
 */

type Piece = { el: SVGPathElement; len: number; from: number; last: number };
type Stroke = { pieces: Piece[]; length: number; start: number; dur: number };

/** 書き終わった（または再生しない）ことを <html data-intro="done"> で知らせる。ヘッダー等のフェードインが参照する */
function markIntroDone() {
  document.documentElement.dataset.intro = "done";
}

// イントロのサインはページを読み込んでから1回だけ再生する（画面遷移で再マウントされても繰り返さない）
let introPlayed = false;

function setPiece(pc: Piece, shown: number) {
  const v = Math.min(pc.len, Math.max(0, shown));
  if (v === pc.last) return;
  pc.last = v;
  pc.el.style.strokeDasharray = `${pc.len} ${pc.len + 50}`;
  // 0 のときは丸いキャップも出ないよう完全に隠す
  pc.el.style.strokeDashoffset = String(v <= 0 ? -(pc.len + 25) : pc.len - v);
  pc.el.style.visibility = v <= 0 ? "hidden" : "visible";
}

type Props = {
  id: string;
  timing?: Partial<SignatureTiming>;
  intro?: boolean;
  className?: string;
  children: ReactNode;
};

export function SignatureAnimator({
  id,
  timing,
  intro = true,
  className,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const override = useContext(TimingOverrideContext);
  const {
    speed,
    gap,
    min,
    startDelay,
    ease: easeName,
  } = { ...DEFAULT_TIMING, ...timing, ...override };

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const pens = root.querySelectorAll<SVGPathElement>("[data-pen]");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const ease = EASINGS[easeName];

    // ピースをストロークごとにまとめ、ストローク内での開始位置を計算
    const strokes: Stroke[] = [];
    pens.forEach((el) => {
      const s = Number(el.dataset.s);
      const len = el.getTotalLength();
      const st =
        strokes[s] ??
        (strokes[s] = { pieces: [], length: 0, start: 0, dur: 0 });
      st.pieces.push({ el, len, from: st.length, last: -1 });
      st.length += len;
    });

    let t = startDelay;
    let end = 0;
    strokes.forEach((st) => {
      st.start = t;
      st.dur = Math.max(min, st.length / speed);
      end = t + st.dur;
      t += st.dur + gap;
    });
    window.dispatchEvent(
      new CustomEvent(READY_EVENT, {
        detail: { id, duration: Math.round(end) },
      }),
    );

    let raf = 0;
    let finished = false;

    const showAll = () =>
      strokes.forEach((st) => st.pieces.forEach((pc) => setPiece(pc, pc.len)));

    const play = () => {
      cancelAnimationFrame(raf);
      finished = false;
      strokes.forEach((st) =>
        st.pieces.forEach((pc) => {
          pc.last = -1;
          setPiece(pc, 0);
        }),
      );
      const t0 = performance.now();
      const tick = () => {
        const elapsed = performance.now() - t0;
        let done = true;
        strokes.forEach((st) => {
          const k = Math.min(1, Math.max(0, (elapsed - st.start) / st.dur));
          if (k < 1) done = false;
          const pos = st.length * ease(k);
          st.pieces.forEach((pc) =>
            setPiece(pc, k >= 1 ? pc.len : pos - pc.from),
          );
        });
        if (done) {
          finished = true;
          if (intro) markIntroDone();
        } else {
          raf = requestAnimationFrame(tick);
        }
      };
      raf = requestAnimationFrame(tick);
    };

    const onReplay = (e: Event) => {
      const target = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (!target || target === id) play();
    };
    window.addEventListener(REPLAY_EVENT, onReplay);

    if (reduced || (intro && introPlayed)) {
      // 完成形を表示
      showAll();
      if (intro) markIntroDone();
    } else {
      if (intro) introPlayed = true;
      play();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(REPLAY_EVENT, onReplay);
      // 途中で外れた場合（開発時の StrictMode の二重実行を含む）は、次のマウントで最初から再生する
      if (intro && !finished) introPlayed = false;
    };
  }, [id, intro, speed, gap, min, startDelay, easeName]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
