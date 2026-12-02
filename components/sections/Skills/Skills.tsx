import { SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { getSkills } from "@/lib/content";
import type { SkillLevel } from "@/content/skills";
import styles from "./Skills.module.css";
import { revealDelay } from "@/lib/reveal";

/** レベルを丸の数で示す（●●● / ●●○ / ●○○）。色の濃さだけに頼らず、どの配色でも見分けられるように */
function Meter({ level }: { level: SkillLevel }) {
  return (
    <span className={styles.meter} aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <i key={n} data-on={n <= level || undefined} />
      ))}
    </span>
  );
}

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
            <Meter level={lv} />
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
                  <Meter level={item.level} />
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
