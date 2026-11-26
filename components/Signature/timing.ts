// サーバー／クライアントのどちらからも読めるよう、"use client" のファイルとは分けておく

export type SignatureTiming = {
  /** ペンの速さ (px / ms) */
  speed: number;
  /** ストロークの間の「ペンを持ち上げる」時間 (ms) */
  gap: number;
  /** 1ストロークの最短時間 (ms) */
  min: number;
  /** 再生開始までの間 (ms) */
  startDelay: number;
};

/** 参照実装（assets/signature-animation.html）の値 */
export const DEFAULT_TIMING: SignatureTiming = { speed: 1.6, gap: 140, min: 90, startDelay: 300 };

/** 再生し直すイベント。detail に id を入れるとそのサインだけ、空なら全部 */
export const REPLAY_EVENT = "signature:replay";
/** 再生時間が決まったときのイベント。detail: { id, duration } */
export const READY_EVENT = "signature:ready";
