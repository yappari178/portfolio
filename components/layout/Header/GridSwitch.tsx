"use client";

import { useSyncExternalStore } from "react";
import {
  getInspect,
  getInspectServer,
  setInspect,
  subscribeInspect,
} from "@/lib/inspect-store";
import styles from "./Header.module.css";

/**
 * Inspect mode のスイッチ。オンで <html data-inspect> が付く
 * （重ね表示は components/inspect/InspectLayer.tsx）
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
      className={styles.switch}
      onClick={() => setInspect(!on)}
    >
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb} />
      </span>
      Grid
      <span className="visually-hidden">（グリッド線と余白の数値を表示）</span>
    </button>
  );
}
