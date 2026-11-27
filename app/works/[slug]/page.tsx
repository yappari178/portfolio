import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import { Footer } from "@/components/layout/Footer/Footer";
import { getCaseStudies, getCaseStudy } from "@/lib/content";
import styles from "./page.module.css";

export async function generateStaticParams() {
  return (await getCaseStudies()).map((w) => ({ slug: w.slug }));
}

export async function generateMetadata(
  { params }: PageProps<"/works/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCaseStudy(slug);
  if (!data) return {};
  const title = `${data.work.title} — Case study`;
  const description = data.work.caseStudy?.lead;
  const url = `/works/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    // openGraph は丸ごと上書きになるので、親（OGP 画像・サイト名など）を引き継ぐ
    openGraph: { ...(await parent).openGraph, title, description, url },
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
