/**
 * Inspect mode の状態（クライアント用）。Grid スイッチと重ね表示の両方から使う。
 * 状態の実体は <html data-inspect>。localStorage に保存し、変更はイベントで知らせる
 */
import { INSPECT_EVENT, INSPECT_STORAGE_KEY } from "./inspect";

const root = () => document.documentElement;

export function subscribeInspect(onChange: () => void) {
  window.addEventListener(INSPECT_EVENT, onChange);
  return () => window.removeEventListener(INSPECT_EVENT, onChange);
}

export const getInspect = () => "inspect" in root().dataset;
export const getInspectServer = () => false;

export function setInspect(on: boolean) {
  if (on) root().dataset.inspect = "";
  else delete root().dataset.inspect;
  try {
    localStorage.setItem(INSPECT_STORAGE_KEY, on ? "1" : "0");
  } catch {
    // プライベートモード等で保存できなくても切り替え自体は動かす
  }
  window.dispatchEvent(new Event(INSPECT_EVENT));
}
