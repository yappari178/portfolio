import { SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { getSkills } from "@/lib/content";
import type { SkillLevel } from "@/content/skills";
import styles from "./Skills.module.css";
import { revealDelay } from "@/lib/reveal";

/** 4カテゴリ × レベル 3段階 */
export async function Skills() {
  const { levels, categories } = await getSkills();
  const order: SkillLevel[] = [3, 2, 1];

  return (
    <section
      data-tone="3"
      id="skills"
      className={`container section`}
      aria-labelledby="skills-title"
    >
      <SectionHead id="skills" />

      <ul
        className={`${styles.legend} indent-3`}
        aria-label="レベルの見方"
        data-reveal="up"
      >
        {order.map((lv) => (
          <li key={lv} className={styles.legendItem}>
            <span className={styles.dot} data-level={lv} aria-hidden="true" />
            {levels[lv]}
          </li>
        ))}
      </ul>

      <div className={`${styles.categories} indent-3`}>
        {categories.map((cat, i) => (
          <div
            key={cat.title}
            className={styles.category}
            data-reveal="up"
            style={revealDelay(i, 0.1)}
          >
            <h3 className={styles.title}>{cat.title}</h3>
            <ul className={styles.items}>
              {cat.items.map((item) => (
                <li key={item.name} className={styles.item}>
                  <span
                    className={styles.dot}
                    data-level={item.level}
                    aria-hidden="true"
                  />
                  {item.name}
                  <span className="visually-hidden">
                    （{levels[item.level]}）
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
