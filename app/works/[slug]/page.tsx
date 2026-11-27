import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import { Footer } from "@/components/layout/Footer/Footer";
import { getCaseStudies, getCaseStudy } from "@/lib/content";
import styles from "./page.module.css";

export async function generateStaticParams() {
  return (await getCaseStudies()).map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCaseStudy(slug);
  if (!data) return {};
  return {
    title: `${data.work.title} — Case study | Taishi Inaba`,
    description: data.work.caseStudy?.lead,
  };
}

/** 直接アクセス・再読み込みしたときの Case study（単独ページ） */
export default async function CaseStudyPage({
  params,
}: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const data = await getCaseStudy(slug);
  if (!data) notFound();

  return (
    <>
      <a href="#main" className="skip-link">
        本文へスキップ
      </a>
      <main id="main" tabIndex={-1} className={styles.page}>
        <CaseStudy data={data} variant="page" />
      </main>
      <Footer />
    </>
  );
}
