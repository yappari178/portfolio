/**
 * コンテンツの取り出し口。画面側はここの関数だけを呼び、データの出どころを知らない作りにする。
 * いまは content/ の TS ファイルを返しているだけだが、将来 CMS（WordPress / Sanity / microCMS）に
 * 移すときは、この中身を API 呼び出しに差し替える（CLAUDE.md 2章）。
 * そのため、いまは同期で返せるものも async にしてある
 */
import { about } from "@/content/about";
import { sections } from "@/content/navigation";
import { profile } from "@/content/profile";
import { skillLevels, skills, strengths } from "@/content/skills";
import { thisSite } from "@/content/this-site";
import { otherWorks, works } from "@/content/works";

export async function getWorks() {
  return works;
}

export async function getWork(slug: string) {
  return works.find((w) => w.slug === slug) ?? null;
}

/** Case study がある作品だけ（/works/[slug] の生成と前後の移動に使う） */
export async function getCaseStudies() {
  return works.filter((w) => w.caseStudy);
}

/**
 * Case study 1件と、前後の作品。Case study が無い slug は null
 */
export async function getCaseStudy(slug: string) {
  const list = await getCaseStudies();
  const index = list.findIndex((w) => w.slug === slug);
  if (index === -1) return null;
  const pick = (w: (typeof list)[number] | undefined) =>
    w ? { slug: w.slug, title: w.title } : null;
  return {
    work: list[index],
    index: index + 1,
    total: list.length,
    prev: pick(list[index - 1]),
    next: pick(list[index + 1]),
  };
}

export async function getOtherWorks() {
  return otherWorks;
}

export async function getProfile() {
  return profile;
}

export async function getSkills() {
  return { levels: skillLevels, categories: skills, strengths };
}

export async function getThisSite() {
  return thisSite;
}

export async function getAbout() {
  return about;
}

/** ページ内のセクション一覧（ナビ・見出し番号用）。CMS には載せない固定の構成 */
export function getSections() {
  return sections;
}

/** id からセクションを引く（見出しの「01 / 05」用） */
export function getSection(id: (typeof sections)[number]["id"]) {
  const index = sections.findIndex((s) => s.id === id);
  return { ...sections[index], total: sections.length };
}
