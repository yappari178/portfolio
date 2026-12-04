import { Fragment } from "react";
import { getProfile } from "@/lib/content";
import { CareerLength } from "@/components/ui/CareerLength/CareerLength";
import styles from "./Profile.module.css";

/**
 * 自己紹介（PC は縦書き・右寄せ）と基本情報。
 * PC は「左上にラベル、右に縦書きの文章、左下に基本情報」の非対称な構図（2026-12-04。強みは Expertise へ移した）
 */
export async function Profile() {
  const { intro, careerSince } = await getProfile();

  return (
    <section
      data-tone="1"
      id="profile"
      className={`container ${styles.profile}`}
      data-spec="space"
      aria-labelledby="profile-title"
    >
      <div className={`grid ${styles.lead}`}>
        <h2 id="profile-title" className={`label ${styles.label}`}>
          Profile
        </h2>
        <p className={`ja-phrase ${styles.statement}`} data-spec="font">
          {intro.statement.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br className="br-pc" />}
              {line}
            </Fragment>
          ))}
        </p>

        <dl className={styles.facts} data-spec="space">
          {intro.facts.map((f) => (
            <div key={f.label} className={styles.fact}>
              <dt className={styles.factLabel}>{f.label}</dt>
              <dd className={styles.factValue}>
                {f.lines.map((line, i) => (
                  <Fragment key={i}>
                    {i > 0 && <br />}
                    {line.includes("{career}") ? (
                      <>
                        {line.split("{career}")[0]}
                        <CareerLength since={careerSince} />
                        {line.split("{career}")[1]}
                      </>
                    ) : (
                      line
                    )}
                  </Fragment>
                ))}
                {"note" in f && (
                  <small className={styles.factNote}>{f.note}</small>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
