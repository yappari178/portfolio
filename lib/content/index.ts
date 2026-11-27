/**
 * コンテンツの取り出し口。画面側はここの関数だけを呼び、データの出どころを知らない作りにする。
 * いまは content/ の TS ファイルを返しているだけだが、将来 CMS（WordPress / Sanity / microCMS）に
 * 移すときは、この中身を API 呼び出しに差し替える（CLAUDE.md 2章）。
 * そのため、いまは同期で返せるものも async にしてある
 */
import { about } from "@/content/about";
import { sections } from "@/content/navigation";
import { profile } from "@/content/profile";
import { skillLevels, skills } from "@/content/skills";
import { otherWorks, works } from "@/content/works";

export async function getWorks() {
  return works;
}

export async function getWork(slug: string) {
  return works.find((w) => w.slug === slug) ?? null;
}

export async function getOtherWorks() {
  return otherWorks;
}

export async function getProfile() {
  return profile;
}

export async function getSkills() {
  return { levels: skillLevels, categories: skills };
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
