/**
 * 大きな見出しの「視覚補正」。
 * 文字には左右に余白（サイドベアリング）があり、64px 以上の見出しでは 2〜4px 右にずれて見える。
 * 1文字目の余白ぶんだけ左に寄せ、下の罫線や小さいラベルの左端と揃える。
 *
 * 値は Inter（ウェイト 500・opsz auto）で各大文字を描画し、インクの左端を実測したもの（em 単位）。
 * 測り直す場合は大文字を 200px で描いてインクの左端を測る（2026-11-30 計測）
 */
const LEFT_BEARING: Record<string, number> = {
  A: 0.007,
  B: 0.065,
  C: 0.04,
  D: 0.065,
  E: 0.065,
  F: 0.065,
  G: 0.04,
  H: 0.065,
  I: 0.068,
  J: 0.033,
  K: 0.065,
  L: 0.065,
  M: 0.065,
  N: 0.065,
  O: 0.04,
  P: 0.065,
  Q: 0.04,
  R: 0.065,
  S: 0.037,
  T: 0.022,
  U: 0.063,
  V: 0.007,
  W: 0.007,
  X: 0.01,
  Y: 0.007,
  Z: 0.028,
};

/** 見出しの文字列から、左に寄せる量（style の marginLeft 用）。補正が要らなければ undefined */
export function opticalIndent(text: string): string | undefined {
  const bearing = LEFT_BEARING[text.trimStart()[0]];
  return bearing ? `-${bearing}em` : undefined;
}
