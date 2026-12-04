import { SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { getSkills } from "@/lib/content";
import type { SkillLevel } from "@/content/skills";
import styles from "./Expertise.module.css";

/**
 * 02 Expertise：強み 3 つ（どう仕事をするか）→ スキル一覧（2026-12-04 に Profile の強みと Skills をまとめた）。
 * - 強みは 1 行に 1 つ。番号・見出し・本文を横に並べ、行と行の間を大きくあける
 * - スキルはグラフや記号にせず、レベルごとの 3 列に名前を並べるだけ
 */
export async function Expertise() {
  const { levels, categories, strengths } = await getSkills();
  const order: SkillLevel[] = [3, 2, 1];
  // カテゴリの順（Markup → JavaScript → CMS → Tools）を保ったまま、レベルごとに分ける
  const byLevel = order.map((lv) => ({
    level: lv,
    items: categories.flatMap((c) =>
      c.items.filter((i) => i.level === lv).map((i) => i.name),
    ),
  }));

  return (
    <section
      data-tone="1"
      id="expertise"
      className="container section"
      aria-labelledby="expertise-title"
    >
      <SectionHead id="expertise" />

      <ol className={styles.strengths} data-spec="space">
        {strengths.map((s, i) => (
          <li key={s.title} className={styles.strength}>
            <span className={`figure ${styles.num}`} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3
              className={`ja-phrase ${styles.strengthTitle}`}
              data-spec={i === 0 ? "font" : undefined}
            >
              {s.title}
            </h3>
            <p className={styles.strengthBody}>{s.body}</p>
          </li>
        ))}
      </ol>

      <div className={`${styles.skills} indent-3`}>
        <h3 className="label">Skills</h3>
        <div className={styles.levels}>
          {byLevel.map(({ level, items }) => (
            <section
              key={level}
              className={styles.level}
              aria-labelledby={`skill-level-${level}`}
            >
              <h4 id={`skill-level-${level}`} className={styles.levelTitle}>
                {levels[level]}
              </h4>
              <ul className={styles.items}>
                {items.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
