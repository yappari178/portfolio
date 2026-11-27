import { CaseStudyPanel } from "@/components/case-study/CaseStudyPanel";

/** パネルはここに置き、前後の作品へ移動しても作り直さない */
export default function PanelLayout({ children }: LayoutProps<"/works">) {
  return <CaseStudyPanel>{children}</CaseStudyPanel>;
}
