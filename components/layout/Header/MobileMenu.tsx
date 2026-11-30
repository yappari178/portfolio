"use client";

import { Arrow } from "@/components/ui/Arrow/Arrow";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Section } from "@/content/navigation";
import styles from "./MobileMenu.module.css";

type Props = {
  name: string;
  sections: readonly Section[];
  links: { github: string; resume: string };
};

/** PC のナビが出る幅（Header.module.css のブレークポイントと合わせる） */
const DESKTOP_QUERY = "(min-width: 1024px)";

/**
 * スマホ・タブレットの全画面メニュー。
 * <dialog> の showModal() を使うので、Esc で閉じる・背面を操作不可にする・
 * 閉じたら開いたボタンにフォーカスを戻す、はブラウザに任せている
 */
export function MobileMenu({ name, sections, links }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const close = () => dialogRef.current?.close();

  // 開いたまま PC 幅に広げたら閉じる
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => mq.matches && close();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={styles.burger}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={show}
      >
        <span className="visually-hidden">メニューを開く</span>
        <i aria-hidden="true" />
        <i aria-hidden="true" />
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        className={styles.dialog}
        aria-label="メニュー"
        onClose={() => setOpen(false)}
      >
        <div className={`container ${styles.bar}`}>
          <Link href="/" className={styles.logo} onClick={close}>
            {name}
          </Link>
          <button
            type="button"
            className={styles.close}
            onClick={close}
            autoFocus
          >
            Close{" "}
            <span className={styles.cross} aria-hidden="true">
              ×
            </span>
          </button>
        </div>

        <nav className={`container ${styles.nav}`} aria-label="メニュー">
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={styles.link} onClick={close}>
                  {s.label}
                  <sup className={styles.num}>{s.num}</sup>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={`container ${styles.bottom}`}>
          <a href={links.resume} className={styles.resume} download>
            Résumé (PDF) <Arrow dir="down" />
          </a>
          <a
            href={links.github}
            className={styles.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <Arrow dir="up-right" />
            <span className="visually-hidden">（新しいタブで開きます）</span>
          </a>
        </div>
      </dialog>
    </>
  );
}
