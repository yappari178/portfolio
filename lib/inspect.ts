// Inspect mode（Grid スイッチ）の状態。サーバー／クライアントどちらからも読めるよう定数だけ置く
// 状態は <html data-inspect> で持ち、localStorage に保存する（読み込み前の復元は app/layout.tsx の bootScript）

export const INSPECT_STORAGE_KEY = "inspect";
export const INSPECT_EVENT = "inspect:change";
