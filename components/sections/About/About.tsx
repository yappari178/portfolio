import Image from "next/image";
import { Fragment } from "react";
import { Placeholder } from "@/components/ui/Placeholder/Placeholder";
import { SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { getAbout, getProfile } from "@/lib/content";
import styles from "./About.module.css";

/** ポートレート、経歴、What I'm looking for、人柄 */
export async function About() {
  const [about, profile] = await Promise.all([getAbout(), getProfile()]);

  return (
    <section
      data-tone="2"
      id="about"
      className="container section"
      aria-labelledby="about-title"
    >
      <SectionHead id="about" />

      <div className={styles.body}>
        <figure className={styles.portrait}>
          {about.portrait ? (
            <Image
              src={about.portrait.src}
              alt={about.portrait.alt}
              width={800}
              height={1000}
              sizes="(min-width: 768px) 40vw, 100vw"
              className={styles.photo}
            />
          ) : (
            <Placeholder
              label="Portrait — 4:5 / B&W"
              className={styles.photo}
            />
          )}
          <figcaption className={styles.caption}>
            <span>
              {profile.name.en} — {profile.name.ja}
            </span>
            <span>{profile.location}</span>
          </figcaption>
        </figure>

        <div className={styles.bio}>
          <h3 className={`ja-phrase ${styles.heading}`}>
            {about.heading.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && <br className="br-pc" />}
                {line}
              </Fragment>
            ))}
          </h3>

          <ol className={styles.timeline} aria-label="経歴">
            {about.timeline.map((t) => (
              <li key={t.title} className={styles.event}>
                <span className={styles.year}>{t.year}</span>
                <span>
                  {t.title}
                  {t.note && <small className={styles.note}>{t.note}</small>}
                </span>
              </li>
            ))}
          </ol>

          <div className={styles.looking}>
            <h4 className={styles.smallLabel}>What I’m looking for</h4>
            <p className={styles.lookingText}>{about.lookingFor}</p>
          </div>
        </div>
      </div>

      <ul className={`${styles.personal} indent-3`}>
        {about.personal.map((p) => (
          <li key={p.label} className={styles.trait}>
            <h4 className={styles.smallLabel}>{p.label}</h4>
            <p className={styles.traitText}>{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
