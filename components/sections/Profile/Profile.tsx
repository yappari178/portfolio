import { Fragment } from "react";
import { getProfile } from "@/lib/content";
import styles from "./Profile.module.css";

/** 自己紹介 → 強み 3つ → 基本情報の一列 */
export async function Profile() {
  const { intro } = await getProfile();

  return (
    <section
      id="profile"
      className={`container ${styles.profile}`}
      data-spec="space"
      aria-labelledby="profile-title"
    >
      <div className={`grid ${styles.lead}`}>
        <h2 id="profile-title" className={`label ${styles.label}`}>
          (Profile)
        </h2>
        <p className={`ja-phrase ${styles.statement}`} data-spec="font">
          {intro.statement.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br className="br-pc" />}
              {line}
            </Fragment>
          ))}
        </p>
      </div>

      <ol className={styles.strengths} data-spec="space">
        {intro.strengths.map((s, i) => (
          <li key={s.title} className={styles.strength}>
            <span className={styles.num} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3
              className={styles.strengthTitle}
              data-spec={i === 0 ? "font" : undefined}
            >
              {s.title}
            </h3>
            <p className={styles.strengthBody}>{s.body}</p>
          </li>
        ))}
      </ol>

      <dl className={styles.facts} data-spec="border">
        {intro.facts.map((f) => (
          <div key={f.label} className={styles.fact}>
            <dt className={styles.factLabel}>{f.label}</dt>
            <dd className={styles.factValue}>
              {f.lines.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
              {"note" in f && (
                <small className={styles.factNote}>{f.note}</small>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
