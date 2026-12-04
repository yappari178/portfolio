"use client";

import { useSyncExternalStore } from "react";
import {
  getInspect,
  getInspectServer,
  setInspect,
  subscribeInspect,
} from "@/lib/inspect-store";
import styles from "./Customize.module.css";

/**
 * Inspect mode のスイッチ（右下の「Grid · Display」の Grid）。オンで <html data-inspect> が付く
 * （重ね表示は components/inspect/InspectLayer.tsx。PC＝1024px 以上のみ）。
 * 見た目は文字だけ。オンのときは小さな四角が塗られ、文字が注釈の色になる
 */
export function GridSwitch() {
  const on = useSyncExternalStore(
    subscribeInspect,
    getInspect,
    getInspectServer,
  );

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      className={`${styles.text} ${styles.switch}`}
      onClick={() => setInspect(!on)}
    >
      <span className={styles.mark} aria-hidden="true" />
      Grid
      <span className="visually-hidden">（グリッド線と余白の数値を表示）</span>
    </button>
  );
}
