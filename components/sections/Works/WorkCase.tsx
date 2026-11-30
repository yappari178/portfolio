import { Arrow } from "@/components/ui/Arrow/Arrow";
import Link from "next/link";
import { opticalIndent } from "@/lib/optical";
import { Chips } from "@/components/ui/Chips/Chips";
import { CodeBlock } from "@/components/ui/CodeBlock/CodeBlock";
import { Placeholder } from "@/components/ui/Placeholder/Placeholder";
import type { Work } from "@/content/works";
import { LazyVideo } from "./LazyVideo";
import { WorkMedia } from "./WorkMedia";
import styles from "./Works.module.css";
import { revealDelay } from "@/lib/reveal";

type Props = {
  work: Work;
  /** 1始まりの番号（Case 01） */
  index: number;
  /** 2件目は左右反転（画面が右、情報が左） */
  reverse: boolean;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** 代表作 1件（ブラウザ枠 + 情報） */
export function WorkCase({ work, index, reverse }: Props) {
  const titleId = `work-${work.slug}`;
  const { media, code } = work;

  const design = media.video ? (
    <LazyVideo
      className={styles.video}
      src={media.video.src}
      poster={media.video.poster}
      label={media.label}
    />
  ) : (
    <Placeholder label={media.label} className={styles.fill} />
  );

  return (
    <article
      className={styles.case}
      data-reverse={reverse || undefined}
      aria-labelledby={titleId}
      data-spec={index === 1 ? "space" : undefined}
    >
      <div className={styles.mediaCol} data-reveal="clip">
        <WorkMedia
          title={work.title}
          address={media.address}
          aspect={media.aspect ?? "16 / 11"}
          design={design}
          code={
            code && (
              <CodeBlock
                className={styles.fill}
                source={code.source}
                lang={code.lang}
                filename={code.filename}
              />
            )
          }
        />
      </div>

      <div
        className={styles.info}
        data-reveal="up"
        style={revealDelay(0, 0, 0.25)}
      >
        <p className={styles.idx}>
          Case {pad(index)} — {work.category} — {work.year}
        </p>
        <h3
          id={titleId}
          className={styles.title}
          data-spec={index === 1 ? "font" : undefined}
          style={{ textIndent: opticalIndent(work.title) }}
        >
          {work.title}
        </h3>
        <p className={`${styles.lead} ja-phrase`}>{work.lead}</p>

        <dl className={styles.facts}>
          {work.role && (
            <div className={styles.fact}>
              <dt>Role</dt>
              <dd>{work.role}</dd>
            </div>
          )}
          <div className={styles.fact}>
            <dt>Stack</dt>
            <dd>
              <Chips items={work.stack} />
            </dd>
          </div>
          {work.period && (
            <div className={styles.fact}>
              <dt>Period</dt>
              <dd>{work.period}</dd>
            </div>
          )}
          {work.notes.map((note) => (
            <div key={note.label} className={styles.fact}>
              <dt>{note.label}</dt>
              <dd>{note.body}</dd>
            </div>
          ))}
        </dl>

        {work.kpis.length > 0 && (
          <ul className={styles.kpis}>
            {work.kpis.map((kpi) => (
              <li key={kpi.label}>
                <b className={styles.kpiValue}>
                  {kpi.before && (
                    <>
                      {kpi.before}
                      <Arrow dir="right" className={styles.kpiArrow} />
                      <span className="visually-hidden">から</span>
                    </>
                  )}
                  {kpi.after}
                </b>
                <span className={styles.kpiLabel}>{kpi.label}</span>
              </li>
            ))}
          </ul>
        )}

        <ul className={styles.links}>
          {work.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`${styles.link} line-link`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label} <Arrow dir="up-right" />
                <span className="visually-hidden">
                  （新しいタブで開きます）
                </span>
              </a>
            </li>
          ))}
          {work.caseStudy && (
            <li>
              {/* トップページからはパネルで開く（app/(home)/@modal）。スクロール位置は保つ */}
              <Link
                href={`/works/${work.slug}`}
                className={`${styles.link} line-link`}
                scroll={false}
              >
                Case study <Arrow dir="right" />
                <span className="visually-hidden">（{work.title}）</span>
              </Link>
            </li>
          )}
        </ul>
      </div>
    </article>
  );
}
