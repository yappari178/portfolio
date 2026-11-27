import { Signature } from "@/components/Signature/Signature";
import { getProfile, getThisSite } from "@/lib/content";
import styles from "./Hero.module.css";

/*
 * 肩書きとステータスは最初から表示する（LCP 対策。サイン自体は SVG なので LCP の対象外で、
 * 肩書きを書き終わりまで隠すと LCP が約 6 秒になるため）。
 * 書き終わってからフェードインするのはヘッダーと四隅だけ。
 */
export async function Hero() {
  const [profile, { lighthouse }] = await Promise.all([
    getProfile(),
    getThisSite(),
  ]);
  // 実測値から「Lighthouse 93–100」のように作る（全部 100 なら「Lighthouse 100」、未計測なら出さない）
  const values = lighthouse.scores.map((s) => s.value);
  const scored = values.every((v) => v !== null) ? (values as number[]) : null;
  const min = scored && Math.min(...scored);
  const max = scored && Math.max(...scored);
  const lighthouseText =
    min === null ? "" : ` · Lighthouse ${min === max ? max : `${min}–${max}`}`;
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.center}>
        <h1 id="hero-title" className={styles.title}>
          <span className="visually-hidden">
            {profile.name.en}（{profile.name.ja}）
          </span>
          <Signature animate idPrefix="hero-sig" className={styles.signature} />
        </h1>

        <p className={styles.role} data-spec="font">
          {profile.role}
          <span className={styles.roleNote}>
            <span className={styles.dash}> — </span>
            {profile.roleNote}
          </span>
        </p>

        <p className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          {profile.status}
        </p>
      </div>

      <div className={`${styles.corners} intro-fade`}>
        <p className={styles.cornerLeft}>{profile.hero.cornerLeft}</p>
        <a className={styles.scroll} href="#profile">
          Scroll
          <span className={styles.scrollLine} aria-hidden="true" />
        </a>
        <p className={styles.cornerRight}>
          {profile.hero.cornerRight}
          {lighthouseText}
        </p>
      </div>
    </section>
  );
}
