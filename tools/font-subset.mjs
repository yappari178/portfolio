#!/usr/bin/env node
/**
 * 和文フォントを「サイトで実際に使っている文字だけ」に絞って書き出す。
 * いまは Zen Kaku Gothic New（本文 400）と しっぽり明朝（大きい文字 400）の2ファイル。和文はすべて 400 で組む（2026-11-30 決定）
 *
 *   npm run fonts:subset   … 文字を集めてフォントを作り直す（Python の fonttools / brotli が必要）
 *   npm run fonts:check    … 作ってあるフォントに無い文字が増えていないかを確認するだけ（Node のみ。ビルド前に自動実行）
 *
 * なぜ：next/font/google の和文フォント（当初は Noto Sans JP）は unicode-range で約120分割 × ウェイト数の @font-face になり、
 * 描画を止める CSS が 67KB、フォントのリクエストが 39本（約900KB）になっていた。Lighthouse（モバイル）で Performance 58 → 実文字サブセットで改善。
 *
 * 文字の集め方：content/・components/・app/ の .ts / .tsx から非 ASCII の文字を拾う（コメントは除く）。
 * ひらがな・カタカナ・記号は全部入れておく（文言を少し直しても抜けにくいように）。
 * 足りない文字はシステムの和文フォント（ヒラギノなど）で表示されるだけなので、壊れはしない。
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const SRC_DIR = join(ROOT, "tools/fonts/src");
const OUT_DIR = join(ROOT, "app/fonts");
const CHARS_FILE = join(OUT_DIR, "ja-subset.chars.txt");
const SCAN_DIRS = ["content", "components", "app"];
/**
 * 絞るフォント。元ファイルは https://github.com/google/fonts の ofl/ から tools/fonts/src/ に置く（Git 管理外）
 * 文字はすべて同じ（あとで文言を変えても、どの書体でも抜けないように）
 */
const FONTS = [
  {
    src: "ZenKakuGothicNew-Regular.ttf",
    out: "ZenKakuGothicNew-Regular-subset.woff2",
  },
  {
    src: "ShipporiMincho-Regular.ttf",
    out: "ShipporiMincho-Regular-subset.woff2",
  },
];

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = join(dir, d.name);
    // dev/ は確認用（本番に出ない）なので、その文字はフォントに入れない
    if (d.isDirectory()) return d.name === "dev" ? [] : walk(p);
    return [".ts", ".tsx"].includes(extname(d.name)) ? [p] : [];
  });
}

const range = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) =>
    String.fromCodePoint(from + i),
  );

function collect() {
  const set = new Set([
    ...range(0x20, 0x7e), // ASCII
    ...range(0x3000, 0x303f), // 和文の記号・句読点
    ...range(0x3041, 0x309f), // ひらがな
    ...range(0x30a0, 0x30ff), // カタカナ
    ...range(0xff01, 0xff5e), // 全角英数・記号
    "〜",
    "—",
    "–",
    "…",
    "・",
    "→",
    "←",
    "↗",
    "↓",
    "×",
  ]);
  for (const dir of SCAN_DIRS) {
    for (const file of walk(join(ROOT, dir))) {
      const text = readFileSync(file, "utf8")
        .replace(/\/\*[\s\S]*?\*\//g, "") // ブロックコメント（JSX の {/* */} も）
        .replace(/(^|[^:"'`])\/\/.*$/gm, "$1"); // 行コメント（URL の // は残す）
      for (const ch of text) if (ch.codePointAt(0) > 0x7e) set.add(ch);
    }
  }
  return [...set].sort().join("");
}

const chars = collect();

if (process.argv.includes("--check")) {
  if (!existsSync(CHARS_FILE)) {
    console.warn(
      "[fonts:check] サブセットがまだありません。npm run fonts:subset を実行してください",
    );
    process.exit(0);
  }
  const have = new Set(readFileSync(CHARS_FILE, "utf8"));
  const missing = [...chars].filter((c) => !have.has(c));
  if (missing.length) {
    console.warn(
      `[fonts:check] 和文フォントに無い文字が ${missing.length} 字あります（システムフォントで表示されます）: ${missing.join("")}\n` +
        "  → npm run fonts:subset で作り直してください",
    );
  } else {
    console.log("[fonts:check] 和文フォントのサブセットは最新です");
  }
  process.exit(0);
}

for (const f of FONTS) {
  if (!existsSync(join(SRC_DIR, f.src))) {
    console.error(
      `元のフォントがありません: tools/fonts/src/${f.src}\n` +
        "  https://github.com/google/fonts/tree/main/ofl から置いてください",
    );
    process.exit(1);
  }
}

const run = (args) =>
  execFileSync("python3", ["-m", "fontTools", ...args], { stdio: "inherit" });

writeFileSync(CHARS_FILE, chars);
for (const f of FONTS) {
  const out = join(OUT_DIR, f.out);
  run([
    "subset",
    join(SRC_DIR, f.src),
    `--text-file=${CHARS_FILE}`,
    // 約物を詰める palt / 縦書き用の vert・vpal・vrt2 を残す（palt と vpal は既定では削られる）
    "--layout-features+=palt,vpal,vert,vrt2",
    "--no-hinting",
    "--desubroutinize",
    "--flavor=woff2",
    `--output-file=${out}`,
  ]);
  const kb = (readFileSync(out).length / 1024).toFixed(1);
  console.log(
    `[fonts:subset] ${[...chars].length} 字 → app/fonts/${f.out} (${kb} KB)`,
  );
}
