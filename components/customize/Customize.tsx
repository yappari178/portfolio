"use client";

import { useEffect, useId, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { FONT_PRESETS } from "./fonts";
import {
  applySettings,
  DEFAULTS,
  loadSettings,
  MOTIONS,
  PALETTES,
  saveSettings,
  type Settings,
} from "./settings";
import styles from "./Customize.module.css";

/**
 * 表示のカスタマイズ（右下のボタン）。配色・動き・書体を見る人が選べる。
 * - 選択肢はネイティブのラジオボタン（矢印キーで選べる・読み上げにも対応）
 * - Esc・パネルの外のクリックで閉じ、ボタンにフォーカスを戻す
 * - 設定はこのブラウザにだけ保存（配色と動きは app/layout.tsx の bootScript が描画前に復元する）
 */
export function Customize({
  showFonts = false,
}: {
  /** 書体の項目を出すか。本番では書体は決め打ちにするので出さない（app/layout.tsx） */
  showFonts?: boolean;
}) {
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
    applySettings(s, showFonts);
  }, [showFonts]);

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
    applySettings(next, showFonts);
    saveSettings(next);
  };

  const isDefault =
    settings.palette === DEFAULTS.palette &&
    settings.motion === DEFAULTS.motion &&
    (!showFonts ||
      (settings.font === DEFAULTS.font &&
        settings.vertical === DEFAULTS.vertical));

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
              {showFonts ? "配色・動き・書体" : "配色と動き"}
              を、お好みで。設定はこのブラウザにだけ保存されます。
            </p>
          </div>

          <fieldset className={styles.group}>
            <legend className={styles.legend}>配色</legend>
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
            <legend className={styles.legend}>動き</legend>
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
                  <span className={styles.optionName}>{m.name}</span>
                </label>
              ))}
            </div>
            {reduced && (
              <p className={styles.note}>
                端末で「視差効果を減らす」がオンのため、動きは控えめにしています。
              </p>
            )}
          </fieldset>

          {showFonts && (
            <fieldset className={styles.group}>
              <legend className={styles.legend}>書体</legend>
              <div className={styles.fonts}>
                {FONT_PRESETS.map((f) => (
                  <label key={f.id} className={styles.option}>
                    <input
                      type="radio"
                      name="customize-font"
                      className={styles.radio}
                      checked={settings.font === f.id}
                      onChange={() => update({ font: f.id })}
                    />
                    <span className={styles.optionName}>{f.name}</span>
                    <span className={styles.optionNote}>{f.note}</span>
                  </label>
                ))}
              </div>
              <label className={styles.check}>
                <input
                  type="checkbox"
                  checked={settings.vertical}
                  onChange={(e) => update({ vertical: e.target.checked })}
                />
                自己紹介の文章を縦書きにする（PC）
              </label>
            </fieldset>
          )}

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

      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        <span className={styles.toggleIcon} aria-hidden="true">
          Aa
        </span>
        <span className={styles.toggleLabel}>
          {open ? "Close" : "Customize"}
        </span>
        <span className="visually-hidden">（表示のカスタマイズ）</span>
      </button>
    </div>
  );
}
