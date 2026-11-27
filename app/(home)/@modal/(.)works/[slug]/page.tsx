import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import { getCaseStudies, getCaseStudy } from "@/lib/content";

export async function generateStaticParams() {
  return (await getCaseStudies()).map((w) => ({ slug: w.slug }));
}

/** トップページから開いたときの Case study（パネルの中身） */
export default async function CaseStudyInPanel({
  params,
}: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const data = await getCaseStudy(slug);
  if (!data) notFound();
  return <CaseStudy data={data} variant="panel" />;
}
