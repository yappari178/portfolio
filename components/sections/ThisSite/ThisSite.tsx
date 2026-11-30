import { Arrow } from "@/components/ui/Arrow/Arrow";
import Image from "next/image";
import { Chips } from "@/components/ui/Chips/Chips";
import { CodeBlock } from "@/components/ui/CodeBlock/CodeBlock";
import { SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { getProfile, getThisSite } from "@/lib/content";
import styles from "./ThisSite.module.css";
import { revealDelay } from "@/lib/reveal";

const pad = (n: number) => String(n).padStart(2, "0");

/** 03 This Site：サインのアニメーションの作り方、コード、Lighthouse、ソース */
export async function ThisSite() {
  const [site, profile] = await Promise.all([getThisSite(), getProfile()]);
  const { lighthouse } = site;

  return (
    <section
      data-tone="4"
      id="this-site"
      className="container section"
      aria-labelledby="this-site-title"
    >
      <SectionHead id="this-site" />

      <div className={styles.intro}>
        <p className={styles.statement} data-reveal="up">
          {site.statement.map((line, i) => (
            <span key={line}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </p>
        <p
          className={`${styles.body} ja-phrase`}
          data-reveal="up"
          style={revealDelay(0, 0, 0.15)}
        >
          {site.body}
        </p>
      </div>

      <ol
        className={styles.steps}
        aria-label="サインのアニメーションができるまで"
      >
        {site.steps.map((step, i) => (
          <li
            key={step.title}
            className={styles.step}
            data-reveal="up"
            style={revealDelay(i, 0.12)}
          >
            <div className={styles.stepImage}>
              <Image
                src={step.image}
                alt={step.alt}
                width={800}
                height={214}
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </div>
            <h3 className={styles.stepTitle}>
              <span className={styles.stepNum}>{pad(i + 1)}</span>
              {step.title}
            </h3>
            <p className={styles.stepBody}>{step.body}</p>
          </li>
        ))}
      </ol>

      <div className={styles.detail}>
        <div className={styles.codeWrap} data-reveal="up">
          <CodeBlock
            className={styles.code}
            source={site.code.source}
            lang={site.code.lang}
            filename={site.code.filename}
          />
        </div>

        <div
          className={styles.side}
          data-reveal="up"
          style={revealDelay(0, 0, 0.2)}
        >
          <h3 className="label">Lighthouse（Mobile）</h3>
          <ul className={styles.scores}>
            {lighthouse.scores.map((s) => (
              <li key={s.label} className={styles.score}>
                <b className={styles.scoreValue}>
                  {s.value ?? (
                    <>
                      <span aria-hidden="true">—</span>
                      <span className="visually-hidden">未計測</span>
                    </>
                  )}
                </b>
                <span className={styles.scoreLabel}>{s.label}</span>
              </li>
            ))}
          </ul>
          <p className={styles.scoreNote}>
            {lighthouse.measuredAt
              ? `${lighthouse.measuredAt} 計測（トップページ）`
              : "公開後に計測して掲載します"}
          </p>

          <Chips items={site.stack} label="使用技術" />

          <a
            href={profile.links.source}
            className={`${styles.source} line-link`}
            target="_blank"
            rel="noopener noreferrer"
          >
            View source on GitHub <Arrow dir="up-right" />
            <span className="visually-hidden">（新しいタブで開きます）</span>
          </a>
        </div>
      </div>
    </section>
  );
}
