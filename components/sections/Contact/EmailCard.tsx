"use client";

import { Arrow } from "@/components/ui/Arrow/Arrow";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  email: string;
  className?: string;
  /** カードの中身（ラベル・アドレス）。矢印の部分だけをこのコンポーネントが差し替える */
  children: ReactNode;
  arrowClassName?: string;
};

/** マウス操作の端末（PC）だけコピーにする。タッチ端末はメールアプリを開く */
const COPY_QUERY = "(hover: hover) and (pointer: fine)";
const COPIED_MS = 2000;

/**
 * メールアドレスのカード。PC はクリックでコピーして「Copied」を表示、スマホは mailto で開く。
 * JS が無い・コピーできない場合も mailto リンクとして動く
 */
export function EmailCard({
  email,
  className,
  children,
  arrowClassName,
}: Props) {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!window.matchMedia(COPY_QUERY).matches || !navigator.clipboard) return;
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    setMessage("メールアドレスをコピーしました");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setCopied(false);
      setMessage("");
    }, COPIED_MS);
  };

  return (
    <>
      <a
        href={`mailto:${email}`}
        className={className}
        onClick={onClick}
        data-copied={copied || undefined}
      >
        {children}
        <span className={arrowClassName} aria-hidden="true">
          {copied ? "Copied" : <Arrow dir="up-right" />}
        </span>
      </a>
      {/* 読み上げ用のお知らせ */}
      <span className="visually-hidden" role="status" aria-live="polite">
        {message}
      </span>
    </>
  );
}
