// サーバー／クライアントのどちらからも読めるよう、"use client" のファイルとは分けておく

/**
 * ストローク内の緩急（ease-in-out）。どれを選んでもストロークの所要時間は変わらず、
 * 時間内での速さの配分だけが変わる。数字はストロークの中間での速さ（平均の何倍か）
 */
export const EASINGS = {
  /** 参照実装の緩急。中間で平均の 2 倍 */
  quad: (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  /** 中間で 3 倍 */
  cubic: (t: number) =>
    t < 0.5 ? 4 * t ** 3 : 1 - Math.pow(-2 * t + 2, 3) / 2,
  /** 中間で 4 倍（このサイトで採用） */
  quart: (t: number) =>
    t < 0.5 ? 8 * t ** 4 : 1 - Math.pow(-2 * t + 2, 4) / 2,
  /** 中間で約 6.9 倍。書き出し・書き終わりがかなりゆっくりになる */
  expo: (t: number) =>
    t <= 0
      ? 0
      : t >= 1
        ? 1
        : t < 0.5
          ? Math.pow(2, 20 * t - 10) / 2
          : (2 - Math.pow(2, -20 * t + 10)) / 2,
} satisfies Record<string, (t: number) => number>;

export type EaseName = keyof typeof EASINGS;

export type SignatureTiming = {
  /** ペンの速さ (px / ms) */
  speed: number;
  /** ストロークの間の「ペンを持ち上げる」時間 (ms) */
  gap: number;
  /** 1ストロークの最短時間 (ms) */
  min: number;
  /** 再生開始までの間 (ms) */
  startDelay: number;
  /** ストローク内の緩急 */
  ease: EaseName;
};

/** 参照実装（assets/signature-animation.html）の値。形・書き順の確認（画素比較）用 */
export const REFERENCE_TIMING: SignatureTiming = {
  speed: 1.6,
  gap: 140,
  min: 90,
  startDelay: 300,
  ease: "quad",
};

/**
 * このサイトで使う値（2026-11-27 /dev/signature で比較して決定）。
 * 参照実装より速く（4.70 → 3.52 秒）、ストローク内の緩急を強めにしている
 */
export const DEFAULT_TIMING: SignatureTiming = {
  ...REFERENCE_TIMING,
  speed: 2.4,
  ease: "quart",
};

/** 再生し直すイベント。detail に id を入れるとそのサインだけ、空なら全部 */
export const REPLAY_EVENT = "signature:replay";
/** 再生時間が決まったときのイベント。detail: { id, duration } */
export const READY_EVENT = "signature:ready";
