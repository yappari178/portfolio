"use client";

import { useSyncExternalStore } from "react";
import { INSPECT_EVENT, INSPECT_STORAGE_KEY } from "@/lib/inspect";
import styles from "./Header.module.css";

const root = () => document.documentElement;

function subscribe(onChange: () => void) {
  window.addEventListener(INSPECT_EVENT, onChange);
  return () => window.removeEventListener(INSPECT_EVENT, onChange);
}

const getSnapshot = () => "inspect" in root().dataset;
const getServerSnapshot = () => false;

function setInspect(on: boolean) {
  if (on) root().dataset.inspect = "";
  else delete root().dataset.inspect;
  try {
    localStorage.setItem(INSPECT_STORAGE_KEY, on ? "1" : "0");
  } catch {
    // プライベートモード等で保存できなくても切り替え自体は動かす
  }
  window.dispatchEvent(new Event(INSPECT_EVENT));
}

/**
 * Inspect mode のスイッチ。オンで <html data-inspect> が付く
 * （グリッド線などの重ね表示はステップ7で実装）
 */
export function GridSwitch() {
  const on = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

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
