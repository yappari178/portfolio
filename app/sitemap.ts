import type { MetadataRoute } from "next";
import { getCaseStudies } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const works = await getCaseStudies();
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...works.map((w) => ({
      url: `${SITE_URL}/works/${w.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
