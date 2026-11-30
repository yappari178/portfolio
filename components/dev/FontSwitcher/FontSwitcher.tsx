"use client";

import { useEffect, useId, useState } from "react";
import {
  CURRENT,
  DISPLAY_OPTIONS,
  EN_OPTIONS,
  FAMILIES,
  JA_DISPLAY_OPTIONS,
  JA_OPTIONS,
  MONO_OPTIONS,
  PRESETS,
  SERIF,
  type Family,
  type FontChoice,
} from "./fonts";
import { MOTION_EVENT } from "@/lib/motion";
import styles from "./FontSwitcher.module.css";

/** 配色の案（styles/themes.css の data-palette） */
const PALETTES = [
  { id: "ink", name: "A 墨色", note: "白〜黒の濃淡。いまの雰囲気の延長" },
  {
    id: "dusty",
    name: "B くすみ色",
    note: "砂・灰緑・青灰・墨。セクションごとに色味",
  },
  { id: "lab", name: "C 青みのグレー", note: "lab と同じ配色" },
] as const;
type PaletteId = (typeof PALETTES)[number]["id"];

/** 動きの案（<html data-motion>） */
const MOTIONS = [
  { id: "relaxed", name: "ゆったり", note: "慣性スクロール・ゆっくりした表示" },
  { id: "snappy", name: "いまの速さ", note: "比較用。慣性なし・演出なし" },
] as const;
type MotionId = (typeof MOTIONS)[number]["id"];

function applyPalette(id: PaletteId) {
  document.documentElement.dataset.palette = id;
}

function applyMotion(id: MotionId) {
  const root = document.documentElement;
  if (id === "snappy") root.dataset.motion = "snappy";
  else delete root.dataset.motion;
  window.dispatchEvent(new Event(MOTION_EVENT));
}

const STORAGE_KEY = "font-preview";

/** Google Fonts の CSS をまだ読み込んでいなければ <link> を足す */
function load(family: Family | null) {
  if (!family) return;
  const id = `font-preview-${family.replace(/\s+/g, "-")}`;
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${FAMILIES[family]}&display=swap`;
  document.head.appendChild(link);
}

const q = (f: Family) => `"${f}"`;

/**
 * 選んだ書体をサイト全体の CSS 変数（styles/tokens.css）に上書きする。
 * 未選択（null）の項目は上書きせず、いまの指定（next/font）のまま
 */
function apply(choice: FontChoice) {
  Object.values(choice).forEach(load);
  const root = document.documentElement.style;
  const en = choice.en
    ? `${q(choice.en)}, "Helvetica Neue", Arial, sans-serif`
    : null;
  // 和文の中の英数字は欧文の書体で出す（いまのサイトと同じ考え方）。
  // ただし欧文がセリフ体のときは、ゴシックの和文と混ざって不自然なので和文フォント自身の英字を使う
  const enSerif = !!choice.en && SERIF.includes(choice.en);
  const enInJa = choice.en
    ? enSerif
      ? null
      : q(choice.en)
    : "var(--font-inter)";
  const jaBody = choice.ja ? q(choice.ja) : "var(--font-noto-sans-jp)";
  const ja =
    choice.en || choice.ja
      ? `${enInJa ? `${enInJa}, ` : ""}${jaBody}, "Hiragino Sans", "Hiragino Kaku Gothic ProN", sans-serif`
      : null;
  const set = (name: string, value: string | null) =>
    value ? root.setProperty(name, value) : root.removeProperty(name);

  set("--font-en", en);
  set("--font-ja", ja);
  set("--font-sans", ja);
  set(
    "--font-display",
    choice.display ? `${q(choice.display)}, Georgia, serif` : null,
  );
  set(
    "--font-ja-display",
    choice.jaDisplay
      ? `${choice.display ? q(choice.display) : (enInJa ?? q(choice.jaDisplay))}, ${q(choice.jaDisplay)}, serif`
      : null,
  );
  // 見出しの字間は Inter に合わせて詰めてあるので、セリフ体のときは少し戻す
  set(
    "--ls-display",
    choice.display && SERIF.includes(choice.display) ? "-0.012em" : null,
  );
  set(
    "--font-mono",
    choice.mono ? `${q(choice.mono)}, ui-monospace, monospace` : null,
  );
}

const same = (a: FontChoice, b: FontChoice) =>
  (Object.keys(a) as (keyof FontChoice)[]).every((k) => a[k] === b[k]);

/**
 * フォントの見比べパネル（右下のボタン）。確認用 URL と開発環境だけに出す（app/layout.tsx）。
 * 選んだ組み合わせはこのブラウザに保存され、ページを移っても・再読み込みしても続く
 */
export function FontSwitcher() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<FontChoice>(CURRENT);
  const [palette, setPalette] = useState<PaletteId>("ink");
  const [motion, setMotion] = useState<MotionId>("relaxed");
  const panelId = useId();

  // 前回の選択を復元
  useEffect(() => {
    try {
      const savedPalette = localStorage.getItem(`${STORAGE_KEY}:palette`);
      if (savedPalette && PALETTES.some((p) => p.id === savedPalette)) {
        setPalette(savedPalette as PaletteId);
        applyPalette(savedPalette as PaletteId);
      }
      const savedMotion = localStorage.getItem(`${STORAGE_KEY}:motion`);
      if (savedMotion === "snappy") {
        setMotion("snappy");
        applyMotion("snappy");
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const c = { ...CURRENT, ...(JSON.parse(saved) as Partial<FontChoice>) };
        setChoice(c);
        apply(c);
      }
    } catch {
      // 保存できない環境では毎回いまのフォントから
    }
  }, []);

  const update = (next: FontChoice) => {
    setChoice(next);
    apply(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // 保存できなくても切り替え自体は動かす
    }
  };

  const choosePalette = (id: PaletteId) => {
    setPalette(id);
    applyPalette(id);
    try {
      localStorage.setItem(`${STORAGE_KEY}:palette`, id);
    } catch {}
  };

  const chooseMotion = (id: MotionId) => {
    setMotion(id);
    applyMotion(id);
    try {
      localStorage.setItem(`${STORAGE_KEY}:motion`, id);
    } catch {}
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = PRESETS.find((p) => same(p.choice, choice));

  const select = (
    label: string,
    key: keyof FontChoice,
    options: { label: string; value: Family | null }[],
  ) => (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <select
        className={styles.select}
        value={choice[key] ?? ""}
        onChange={(e) =>
          update({
            ...choice,
            [key]: (e.target.value || null) as Family | null,
          })
        }
      >
        {options.map((o) => (
          <option key={o.label} value={o.value ?? ""}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className={styles.root}>
      {open && (
        <section
          id={panelId}
          className={styles.panel}
          aria-label="見た目の見比べ"
        >
          <div className={styles.head}>
            <p className={styles.title}>見た目の見比べ</p>
            <p className={styles.sub}>
              確認用の表示です。本番のサイトには出ません。
            </p>
          </div>

          <p className={styles.group}>配色</p>
          <ul className={styles.segs}>
            {PALETTES.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={styles.preset}
                  aria-pressed={palette === p.id}
                  onClick={() => choosePalette(p.id)}
                >
                  <span className={styles.presetName}>{p.name}</span>
                  <span className={styles.presetNote}>{p.note}</span>
                </button>
              </li>
            ))}
          </ul>

          <p className={styles.group}>動き</p>
          <ul className={styles.segs}>
            {MOTIONS.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={styles.preset}
                  aria-pressed={motion === p.id}
                  onClick={() => chooseMotion(p.id)}
                >
                  <span className={styles.presetName}>{p.name}</span>
                  <span className={styles.presetNote}>{p.note}</span>
                </button>
              </li>
            ))}
          </ul>

          <p className={styles.group}>フォント</p>
          <ul className={styles.presets}>
            {PRESETS.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={styles.preset}
                  aria-pressed={active?.id === p.id}
                  onClick={() => update(p.choice)}
                >
                  <span className={styles.presetName}>{p.name}</span>
                  <span className={styles.presetNote}>{p.note}</span>
                </button>
              </li>
            ))}
          </ul>

          <details className={styles.custom}>
            <summary className={styles.summary}>個別に選ぶ</summary>
            <div className={styles.fields}>
              {select("欧文", "en", EN_OPTIONS)}
              {select("和文", "ja", JA_OPTIONS)}
              {select("大きな見出し（欧文）", "display", DISPLAY_OPTIONS)}
              {select("大きな和文", "jaDisplay", JA_DISPLAY_OPTIONS)}
              {select("等幅（番号・コード）", "mono", MONO_OPTIONS)}
            </div>
          </details>
        </section>
      )}

      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        <span className={styles.toggleAa} aria-hidden="true">
          Aa
        </span>
        {open ? "閉じる" : (active?.name ?? "カスタム")}
      </button>
    </div>
  );
}
