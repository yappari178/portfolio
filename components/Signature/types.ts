export type SignaturePiece = {
  /** このピースが受け持つインクの範囲 */
  clip: string;
  /** マスク内でなぞるペンの軌跡 */
  pen: string;
  /** ストローク番号（書き順）。同じ番号のピースはひと筆で続けて描く */
  stroke: number;
  /** ペンの太さ。指定がなければ既定値（50）。ピースごとに調整済みの値なので変えないこと */
  width?: number;
};

export type SignatureData = {
  viewBox: string;
  maskBox: { width: number; height: number };
  /** サイン全体のインク（塗り） */
  ink: string;
  /** 描画順に並んだピース */
  pieces: SignaturePiece[];
};
