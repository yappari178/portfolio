import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Signature } from "@/components/Signature/Signature";
import { DEFAULT_TIMING } from "@/components/Signature/timing";
import { Duration, EaseProvider, EaseSwitch, ReplayButton } from "./controls";
import styles from "./page.module.css";

/**
 * 開発用：サインの再生速度の比較ページ（/dev/signature）。本番ビルドでは 404。
 * 速さと緩急以外（ストローク間の休み・最短時間・開始待ち）は参照実装の値のまま。
 */
export const metadata: Metadata = {
  title: "Signature speed (dev)",
  robots: { index: false },
};

const VARIANTS = [
  { id: "s16", label: "SPEED 1.6（参照実装）", speed: 1.6 },
  { id: "s20", label: "SPEED 2.0（採用）", speed: 2.0 },
  { id: "s24", label: "SPEED 2.4", speed: 2.4 },
  { id: "s30", label: "SPEED 3.0", speed: 3.0 },
];

export default function SignatureSpeedPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className={`container ${styles.main}`}>
      <EaseProvider>
        <header className={styles.head}>
          <h1 className={styles.title}>Signature speed</h1>
          <p className={styles.note}>
            GAP {DEFAULT_TIMING.gap}ms / MIN {DEFAULT_TIMING.min}ms / 開始待ち{" "}
            {DEFAULT_TIMING.startDelay}ms は共通。
            再生時間は開始待ちを含む。緩急を変えても再生時間は変わらない（切り替えると全部再生し直す）。
          </p>
          <ReplayButton>全部もう一度</ReplayButton>
          <EaseSwitch />
        </header>

        <ul className={styles.list}>
          {VARIANTS.map((v) => (
            <li key={v.id} className={styles.item}>
              <div className={styles.meta}>
                <p className={styles.label}>{v.label}</p>
                <p className={styles.duration}>
                  <Duration id={v.id} />
                </p>
                <ReplayButton id={v.id}>もう一度</ReplayButton>
              </div>
              <Signature
                animate
                intro={false}
                idPrefix={v.id}
                timing={{ speed: v.speed }}
                className={styles.sig}
              />
            </li>
          ))}
        </ul>
      </EaseProvider>
    </main>
  );
}
