"use client";

import { useEffect, useState, type ReactNode } from "react";
import { READY_EVENT, REPLAY_EVENT } from "@/components/Signature/timing";
import styles from "./page.module.css";

/** id を省略すると全部のサインを再生し直す */
export function ReplayButton({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={styles.button}
      onClick={() => window.dispatchEvent(new CustomEvent(REPLAY_EVENT, { detail: { id } }))}
    >
      {children}
    </button>
  );
}

export function Duration({ id }: { id: string }) {
  const [ms, setMs] = useState<number | null>(null);

  useEffect(() => {
    const onReady = (e: Event) => {
      const d = (e as CustomEvent<{ id: string; duration: number }>).detail;
      if (d.id === id) setMs(d.duration);
    };
    window.addEventListener(READY_EVENT, onReady);
    return () => window.removeEventListener(READY_EVENT, onReady);
  }, [id]);

  return <>{ms === null ? "—" : `${(ms / 1000).toFixed(2)} 秒`}</>;
}
