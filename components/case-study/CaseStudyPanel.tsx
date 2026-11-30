"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import styles from "./CaseStudyPanel.module.css";

/** 閉じるアニメーションの長さ（CSS の .panel[data-closing] と合わせる） */
const CLOSE_MS = 350;

const PanelContext = createContext<{ close: () => void } | null>(null);

/** パネル内の Close ボタン用 */
export function usePanel() {
  const ctx = useContext(PanelContext);
  if (!ctx) throw new Error("usePanel は CaseStudyPanel の中で使う");
  return ctx;
}

const focusTitle = (root: HTMLElement) =>
  requestAnimationFrame(() =>
    root
      .querySelector<HTMLElement>("[data-case-title]")
      ?.focus({ preventScroll: true }),
  );

/**
 * 右からスライドする Case study パネル（トップページから開いたとき）。
 * - ネイティブの <dialog> の showModal()：フォーカストラップ・背面の操作不可は標準の挙動
 * - Esc・背景クリック・Close で閉じる → URL を元に戻す（router.back）
 * - 閉じたら開いたときのリンクにフォーカスを戻す
 * - 前後の作品へ移動してもパネルは開いたまま（このコンポーネントは layout にあり作り直されない）
 */
export function CaseStudyPanel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const closing = useRef(false);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    // Next.js は閉じたパネルを破棄せず隠して残す（<Activity>）ので、再表示のたびに状態を戻す
    closing.current = false;
    delete dialog.dataset.closing;
    opener.current = document.activeElement as HTMLElement | null;
    if (!dialog.open) dialog.showModal();
    focusTitle(dialog);

    return () => {
      // ブラウザの戻るボタンなど close() を通らずに隠れた場合：
      // 開いたまま残るとページが操作できず、スクロールも止まったままになるので閉じておく
      if (dialog.open) {
        closing.current = true; // onClose から router.back() を呼ばせない
        dialog.close();
      }
      const el = opener.current;
      if (el?.isConnected) el.focus({ preventScroll: true });
    };
  }, []);

  // 前後の作品へ移動したら、パネルの先頭に戻してタイトルにフォーカス
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const dialog = ref.current;
    if (!dialog) return;
    dialog.scrollTop = 0;
    focusTitle(dialog);
  }, [pathname]);

  const close = useCallback(() => {
    const dialog = ref.current;
    if (!dialog || closing.current) return;
    closing.current = true;
    const finish = () => {
      dialog.close();
      router.back();
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
    } else {
      dialog.dataset.closing = "";
      setTimeout(finish, CLOSE_MS);
    }
  }, [router]);

  return (
    <PanelContext.Provider value={{ close }}>
      <dialog
        ref={ref}
        className={`${styles.panel} tone-1`}
        aria-labelledby="case-title"
        onCancel={(e) => {
          // Esc：すぐ閉じずにアニメーションしてから閉じる
          e.preventDefault();
          close();
        }}
        onClose={(e) => {
          // close イベントは少し遅れて届く。届いた時点でもう開き直していれば（開発時の
          // React の二重実行で「閉じる→開く」が続いた場合など）、古い知らせなので無視する
          if (e.currentTarget.open) return;
          // Esc の連打などでブラウザが強制的に閉じた場合も URL を戻す
          if (!closing.current) {
            closing.current = true;
            router.back();
          }
        }}
        onClick={(e) => {
          // 背景（::backdrop）のクリックは dialog 自身への、枠の外のクリックとして届く
          if (e.target !== e.currentTarget) return;
          const r = e.currentTarget.getBoundingClientRect();
          const inside =
            e.clientX >= r.left &&
            e.clientX <= r.right &&
            e.clientY >= r.top &&
            e.clientY <= r.bottom;
          if (!inside) close();
        }}
      >
        {children}
      </dialog>
    </PanelContext.Provider>
  );
}

/** パネルの Close ボタン */
export function PanelClose({ className }: { className?: string }) {
  const { close } = usePanel();
  return (
    <button type="button" className={className} onClick={close}>
      Close <i aria-hidden="true">×</i>
    </button>
  );
}
