/**
 * トップページのレイアウト。@modal スロットに Case study パネルを差し込む。
 * トップページから /works/[slug] へ移動したときだけ (.)works が横取りしてパネルで開く。
 * 直接アクセス・再読み込みのときは app/works/[slug] の単独ページになる
 */
import { SceneObserver } from "@/components/theme/SceneObserver";

export default function HomeLayout({ children, modal }: LayoutProps<"/">) {
  return (
    <>
      {children}
      {modal}
      {/* スクロールに合わせてページ全体の配色を切り替える（styles/themes.css） */}
      <SceneObserver />
    </>
  );
}
