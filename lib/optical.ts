/**
 * 大きな見出しの「視覚補正」。
 * 文字には左右に余白（サイドベアリング）があり、大きな見出しでは数 px 右にずれて見える。
 * 1文字目の余白ぶんだけ左に寄せ、下の文章や小さいラベルの左端と揃える。
 *
 * 値は見出しの書体（Cardo、ウェイト 400）で各大文字を 200px で描画し、インクの左端を実測したもの（em 単位）。
 * 負の値（J など、左にはみ出す字）は右に寄せる。書体を変えたら測り直すこと（2026-11-30 計測）
 */
const LEFT_BEARING: Record<string, number> = {
  A: 0.003,
  B: 0.005,
  C: 0.05,
  D: 0.022,
  E: 0.003,
  F: 0.043,
  G: 0.055,
  H: 0.03,
  I: 0.043,
  J: -0.1,
  K: 0.02,
  L: 0.02,
  M: 0.013,
  N: 0.03,
  O: 0.052,
  P: 0.02,
  Q: 0.052,
  R: 0.02,
  S: 0.043,
  T: 0.03,
  U: 0.018,
  V: 0.003,
  W: -0.005,
  X: 0.003,
  Y: 0.003,
  Z: 0.037,
};

/** 見出しの文字列から、左に寄せる量（style の textIndent / marginLeft 用）。補正が要らなければ undefined */
export function opticalIndent(text: string): string | undefined {
  const bearing = LEFT_BEARING[text.trimStart()[0]];
  return bearing ? `${-bearing}em` : undefined;
}
