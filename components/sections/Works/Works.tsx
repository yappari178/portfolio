import { SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { opticalIndent } from "@/lib/optical";
import { getOtherWorks, getWorks } from "@/lib/content";
import { OtherWorks } from "./OtherWorks";
import { WorkCase } from "./WorkCase";
import styles from "./Works.module.css";

/** 01 Selected Works：代表作 + その他の実績リスト */
export async function Works() {
  const [works, others] = await Promise.all([getWorks(), getOtherWorks()]);

  return (
    <section
      data-tone="2"
      id="works"
      className="container section pause-before"
      aria-labelledby="works-title"
    >
      <SectionHead
        id="works"
        // スマホは「Works」だけ（ワイヤーフレーム mobile.html）
        title={
          <>
            <span
              className={styles.selected}
              style={{ marginLeft: opticalIndent("S") }}
            >
              Selected{" "}
            </span>
            Works
          </>
        }
        count={works.length}
      />

      {works.map((work, i) => (
        <WorkCase
          key={work.slug}
          work={work}
          index={i + 1}
          feature={i === 0}
          reverse={i % 2 === 1}
        />
      ))}

      {others.length > 0 && <OtherWorks items={others} />}
    </section>
  );
}
