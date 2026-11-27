"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { TimingOverrideContext } from "@/components/Signature/TimingOverride";
import {
  DEFAULT_TIMING,
  READY_EVENT,
  REPLAY_EVENT,
  type EaseName,
} from "@/components/Signature/timing";
import styles from "./page.module.css";

/** id を省略すると全部のサインを再生し直す */
export function ReplayButton({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={styles.button}
      onClick={() =>
        window.dispatchEvent(new CustomEvent(REPLAY_EVENT, { detail: { id } }))
      }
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

const EASE_OPTIONS: { value: EaseName; label: string; note: string }[] = [
  { value: "quad", label: "Quad（参照実装）", note: "中間で平均の2倍" },
  { value: "cubic", label: "Cubic", note: "3倍" },
  { value: "quart", label: "Quart（採用）", note: "4倍" },
  { value: "expo", label: "Expo", note: "約6.9倍" },
];

const EaseStateContext = createContext<
  [EaseName, (v: EaseName) => void] | null
>(null);

/** 配下のサインの緩急をまとめて切り替える */
export function EaseProvider({ children }: { children: ReactNode }) {
  const [ease, setEase] = useState<EaseName>(DEFAULT_TIMING.ease);
  return (
    <EaseStateContext.Provider value={[ease, setEase]}>
      <TimingOverrideContext.Provider value={{ ease }}>
        {children}
      </TimingOverrideContext.Provider>
    </EaseStateContext.Provider>
  );
}

export function EaseSwitch() {
  const state = useContext(EaseStateContext);
  if (!state) return null;
  const [ease, setEase] = state;

  return (
    <fieldset className={styles.ease}>
      <legend className={styles.easeLegend}>
        緩急（ストロークの中間での速さ）
      </legend>
      {EASE_OPTIONS.map((o) => (
        <label key={o.value} className={styles.easeOption}>
          <input
            type="radio"
            name="ease"
            value={o.value}
            checked={ease === o.value}
            onChange={() => setEase(o.value)}
          />
          {o.label}
          <span className={styles.easeNote}>{o.note}</span>
        </label>
      ))}
    </fieldset>
  );
}
