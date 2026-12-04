"use client";

import { useEffect, useId, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import {
  applySettings,
  DEFAULTS,
  loadSettings,
  MOTIONS,
  PALETTES,
  saveSettings,
  type Settings,
} from "./settings";
import { GridSwitch } from "./GridSwitch";
import styles from "./Customize.module.css";

/**
 * 右下の「Grid · Display」。Grid は Inspect mode のスイッチ、Display は表示のカスタマイズ。
 * 背景を持たない小さな文字のボタンで、ページの余白（右端・下端）にそろえて置く（2026-12-04）。
 * 表示のカスタマイズ：カラー（ライト / デフォルト / ダーク）とスピード（1〜3）を見る人が選べる。
 * - 選択肢はネイティブのラジオボタン（矢印キーで選べる・読み上げにも対応）
 * - Esc・パネルの外のクリックで閉じ、ボタンにフォーカスを戻す
 * - 設定はこのブラウザにだけ保存（配色と動きは app/layout.tsx の bootScript が描画前に復元する）
 */
export function Customize() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [reduced, setReduced] = useState(false);
  const panelId = useId();
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // 保存した設定を復元（書体はここで反映。配色・動きは bootScript で反映済み）
  useEffect(() => {
    const s = loadSettings();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage の値の復元は初回だけ
    setSettings(s);
    setReduced(prefersReducedMotion());
    applySettings(s);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const update = (patch: Partial<Settings>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    applySettings(next);
    saveSettings(next);
  };

  const isDefault =
    settings.palette === DEFAULTS.palette &&
    settings.motion === DEFAULTS.motion;

  return (
    <div ref={rootRef} className={`${styles.root} intro-fade`}>
      {open && (
        <section
          id={panelId}
          className={styles.panel}
          aria-labelledby={titleId}
        >
          <div className={styles.head}>
            <p className={styles.eyebrow}>Customize</p>
            <h2 id={titleId} className={styles.title}>
              表示のカスタマイズ
            </h2>
            <p className={styles.lead}>
              カラーとスピードを、お好みで。設定はこのブラウザにだけ保存されます。
            </p>
          </div>

          <fieldset className={styles.group}>
            <legend className={styles.legend}>カラー</legend>
            <div className={styles.palettes}>
              {PALETTES.map((p) => (
                <label key={p.id} className={styles.option}>
                  <input
                    type="radio"
                    name="customize-palette"
                    className={styles.radio}
                    checked={settings.palette === p.id}
                    onChange={() => update({ palette: p.id })}
                  />
                  <span className={styles.swatch} aria-hidden="true">
                    {p.swatch.map((c) => (
                      <i key={c} style={{ background: c }} />
                    ))}
                  </span>
                  <span className={styles.optionName}>{p.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className={styles.group} disabled={reduced}>
            <legend className={styles.legend}>スピード</legend>
            <div className={styles.segs}>
              {MOTIONS.map((m) => (
                <label key={m.id} className={styles.option}>
                  <input
                    type="radio"
                    name="customize-motion"
                    className={styles.radio}
                    checked={settings.motion === m.id}
                    onChange={() => update({ motion: m.id })}
                  />
                  <span className={styles.speedNum}>{m.name}</span>
                  <span className={styles.optionNote}>{m.note}</span>
                </label>
              ))}
            </div>
            {reduced && (
              <p className={styles.note}>
                端末で「視差効果を減らす」がオンのため、スクロールと表示の動きは付けていません。
              </p>
            )}
          </fieldset>

          <button
            type="button"
            className={styles.reset}
            disabled={isDefault}
            onClick={() => update(DEFAULTS)}
          >
            標準に戻す
          </button>
        </section>
      )}

      <div className={styles.bar}>
        <span className={styles.gridItem}>
          <GridSwitch />
          <span className={styles.dot} aria-hidden="true">
            ·
          </span>
        </span>
        <button
          ref={toggleRef}
          type="button"
          className={styles.text}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Display"}
          <span className="visually-hidden">（表示のカスタマイズ）</span>
        </button>
      </div>
    </div>
  );
}
