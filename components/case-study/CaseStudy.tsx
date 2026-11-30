import { Arrow } from "@/components/ui/Arrow/Arrow";
import Image from "next/image";
import { opticalIndent } from "@/lib/optical";
import Link from "next/link";
import { LazyVideo } from "@/components/sections/Works/LazyVideo";
import { WorkMedia } from "@/components/sections/Works/WorkMedia";
import worksStyles from "@/components/sections/Works/Works.module.css";
import { CodeBlock } from "@/components/ui/CodeBlock/CodeBlock";
import { Placeholder } from "@/components/ui/Placeholder/Placeholder";
import type { Kpi, Shot } from "@/content/works";
import type { getCaseStudy } from "@/lib/content";
import { PanelClose } from "./CaseStudyPanel";
import styles from "./CaseStudy.module.css";

type Data = NonNullable<Awaited<ReturnType<typeof getCaseStudy>>>;

type Props = {
  data: Data;
  /** panel: トップページから開いたパネル / page: 直接アクセスしたときの単独ページ */
  variant: "panel" | "page";
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Case study の中身（課題 → 工夫 → 結果 → 学び + 前後の作品）。
 * パネルと単独ページで共通。違いは上のバーの左側と Close の動き、前後移動の履歴の扱いだけ
 */
export function CaseStudy({ data, variant }: Props) {
  const { work, index, total, prev, next } = data;
  const cs = work.caseStudy!;
  const panel = variant === "panel";
  const counter = `Case ${pad(index)} / ${pad(total)}`;
  const after = next ?? prev;

  return (
    <>
      <div className={styles.top}>
        {panel ? (
          <p className={styles.mono}>{counter}</p>
        ) : (
          <Link href="/" className={styles.logo}>
            Taishi Inaba
          </Link>
        )}

        <nav className={styles.nav} aria-label="作品の移動">
          {prev ? (
            <CaseLink panel={panel} slug={prev.slug} className="hover-line">
              <Arrow dir="left" /> Prev
              <span className="visually-hidden">（{prev.title}）</span>
            </CaseLink>
          ) : (
            <span className={styles.disabled} aria-hidden="true">
              <Arrow dir="left" /> Prev
            </span>
          )}
          {next ? (
            <CaseLink panel={panel} slug={next.slug} className="hover-line">
              Next <Arrow dir="right" />
              <span className="visually-hidden">（{next.title}）</span>
            </CaseLink>
          ) : (
            <span className={styles.disabled} aria-hidden="true">
              Next <Arrow dir="right" />
            </span>
          )}
          {panel ? (
            <PanelClose className={styles.close} />
          ) : (
            <Link href="/#works" className={styles.close}>
              Close <i aria-hidden="true">×</i>
              <span className="visually-hidden">（作品一覧へ戻る）</span>
            </Link>
          )}
        </nav>
      </div>

      <article className={styles.body} aria-labelledby="case-title">
        <p className={styles.mono}>
          {!panel && `${counter} — `}
          {work.category} — {work.year}
        </p>
        <h1
          id="case-title"
          className={styles.title}
          tabIndex={-1}
          data-case-title
          style={{ textIndent: opticalIndent(work.title) }}
        >
          {work.title}
        </h1>
        <p className={`${styles.lead} ja-phrase`}>{cs.lead}</p>

        <dl className={styles.meta}>
          {cs.meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>
                {m.lines.map((line, i) => (
                  <span key={i}>{line}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <div className={styles.media}>
          <WorkMedia
            title={work.title}
            address={work.media.address}
            aspect={work.media.aspect ?? "16 / 11"}
            design={
              work.media.video ? (
                <LazyVideo
                  className={worksStyles.video}
                  src={work.media.video.src}
                  poster={work.media.video.poster}
                  label={work.media.label}
                />
              ) : (
                <Placeholder
                  label="Screen recording"
                  className={worksStyles.fill}
                />
              )
            }
          />
        </div>

        <Block num={1} title="Challenge">
          <p className={`${styles.text} ja-phrase`}>{cs.challenge}</p>
        </Block>

        <Block num={2} title="Approach">
          <p className={`${styles.text} ja-phrase`}>{cs.approach.body}</p>
          {cs.approach.code && (
            <CodeBlock
              className={styles.code}
              source={cs.approach.code.source}
              lang={cs.approach.code.lang}
              filename={cs.approach.code.filename}
            />
          )}
          {cs.approach.beforeAfter && (
            <div className={styles.ba}>
              <ShotFigure
                label="Before"
                shot={cs.approach.beforeAfter.before}
              />
              <ShotFigure label="After" shot={cs.approach.beforeAfter.after} />
            </div>
          )}
        </Block>

        <Block num={3} title="Result">
          {cs.result.kpis.length > 0 && (
            <ul className={styles.kpis}>
              {cs.result.kpis.map((kpi) => (
                <KpiItem key={kpi.label} kpi={kpi} />
              ))}
            </ul>
          )}
          {cs.result.body && (
            <p className={`${styles.text} ${styles.resultText} ja-phrase`}>
              {cs.result.body}
            </p>
          )}
        </Block>

        <Block num={4} title="Learnings">
          <p className={`${styles.text} ja-phrase`}>{cs.learnings}</p>
        </Block>

        {after && (
          <CaseLink panel={panel} slug={after.slug} className={styles.next}>
            <span>
              <span className="label">
                {next ? "Next case" : "Previous case"}
              </span>
              <b
                className={styles.nextTitle}
                style={{ textIndent: opticalIndent(after.title) }}
              >
                {after.title}
              </b>
            </span>
            <span className={styles.nextArrow} aria-hidden="true">
              <Arrow dir={next ? "right" : "left"} />
            </span>
          </CaseLink>
        )}
      </article>
    </>
  );
}

/**
 * 前後の作品へのリンク。
 * - パネル：履歴に積まない（閉じたら 1 回の「戻る」でトップに戻れるように）。スクロール位置も保つ
 * - 単独ページ：通常の <a>。Link だとトップページ用のパネル（@modal）に横取りされて開いてしまうため
 */
function CaseLink({
  panel,
  slug,
  className,
  children,
}: {
  panel: boolean;
  slug: string;
  className?: string;
  children: React.ReactNode;
}) {
  const href = `/works/${slug}`;
  return panel ? (
    <Link href={href} className={className} replace scroll={false}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

function Block({
  num,
  title,
  children,
}: {
  num: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.block} aria-labelledby={`case-${num}`}>
      <h2 id={`case-${num}`} className={styles.blockHead}>
        <span className={styles.mono}>{pad(num)}</span>
        <span className={styles.blockTitle}>{title}</span>
      </h2>
      <div className={styles.blockBody}>{children}</div>
    </section>
  );
}

function ShotFigure({ label, shot }: { label: string; shot: Shot }) {
  return (
    <figure>
      {shot.image ? (
        <div className={styles.shot}>
          <Image
            src={shot.image}
            alt={shot.alt}
            fill
            sizes="(min-width: 880px) 270px, 45vw"
          />
        </div>
      ) : (
        <Placeholder label={shot.alt} className={styles.shot} />
      )}
      <figcaption className={styles.cap}>
        <span>{label}</span>
        {shot.value && <b>{shot.value}</b>}
      </figcaption>
    </figure>
  );
}

function KpiItem({ kpi }: { kpi: Kpi }) {
  return (
    <li className={styles.kpi}>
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
  );
}
