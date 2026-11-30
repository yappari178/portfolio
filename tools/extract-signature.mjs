/**
 * assets/signature-animation.html（完成済みの参照実装）から SVG のデータを取り出し、
 * components/Signature/signature-data.ts を生成する。
 *
 * パスの値は一切加工しない（文字列をそのまま写す）。
 * サインを作り直したときは HTML を差し替えて再実行する:
 *   node tools/extract-signature.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const html = readFileSync(`${root}assets/signature-animation.html`, "utf8");

const one = (re, label) => {
  const m = html.match(re);
  if (!m) throw new Error(`${label} が見つかりません`);
  return m;
};

const viewBox = one(/<svg id="signature" viewBox="([^"]+)"/, "viewBox")[1];
const ink = one(
  /<path id="sig-ink" fill-rule="evenodd" d="([^"]+)"/,
  "sig-ink",
)[1];

const clips = new Map();
for (const m of html.matchAll(
  /<clipPath id="c(\d+)"><path d="([^"]+)"\/><\/clipPath>/g,
)) {
  clips.set(Number(m[1]), m[2]);
}

const masks = new Map();
let maskBox;
for (const m of html.matchAll(
  /<mask id="m(\d+)" maskUnits="userSpaceOnUse" x="0" y="0" width="(\d+)" height="(\d+)"><path class="pen" data-s="(\d+)"(?: style="stroke-width:(\d+(?:\.\d+)?)")? d="([^"]+)"\/><\/mask>/g,
)) {
  const box = { width: Number(m[2]), height: Number(m[3]) };
  if (
    maskBox &&
    (maskBox.width !== box.width || maskBox.height !== box.height)
  ) {
    throw new Error(`mask ${m[1]} のサイズが他と違います`);
  }
  maskBox = box;
  masks.set(Number(m[1]), {
    stroke: Number(m[4]),
    ...(m[5] ? { width: Number(m[5]) } : {}),
    pen: m[6],
  });
}

// <use> の並び順＝描画順。clip と mask の番号が一致していることも確認する
const order = [
  ...html.matchAll(
    /<use class="ink" href="#sig-ink" clip-path="url\(#c(\d+)\)" mask="url\(#m(\d+)\)"\/>/g,
  ),
].map((m) => {
  if (m[1] !== m[2])
    throw new Error(`use の clip(${m[1]}) と mask(${m[2]}) が一致しません`);
  return Number(m[1]);
});

const penCount = (html.match(/class="pen"/g) ?? []).length;
if (
  order.length !== clips.size ||
  order.length !== masks.size ||
  order.length !== penCount
) {
  throw new Error(
    `数が合いません use=${order.length} clip=${clips.size} mask=${masks.size} pen=${penCount}`,
  );
}

const pieces = order.map((i) => ({ clip: clips.get(i), ...masks.get(i) }));

const out = `// このファイルは tools/extract-signature.mjs で自動生成しています。手で編集しないこと。
// 元データ: assets/signature-animation.html

import type { SignatureData } from "./types";

export const signatureData: SignatureData = ${JSON.stringify(
  { viewBox, maskBox, ink, pieces },
  null,
  2,
)};
`;

writeFileSync(`${root}components/Signature/signature-data.ts`, out);
console.log(
  `pieces: ${pieces.length}, strokes: ${new Set(pieces.map((p) => p.stroke)).size}, custom width: ${pieces.filter((p) => p.width).length}`,
);
