import { Signature } from "@/components/Signature/Signature";
import { profile } from "@/content/profile";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.center}>
        <h1 id="hero-title" className={styles.title}>
          <span className="visually-hidden">
            {profile.name.en}（{profile.name.ja}）
          </span>
          <Signature animate idPrefix="hero-sig" className={styles.signature} />
        </h1>

        <p className={`${styles.role} intro-fade`}>
          {profile.role}
          <span className={styles.roleNote}>
            <span className={styles.dash}> — </span>
            {profile.roleNote}
          </span>
        </p>

        <p className={`${styles.status} intro-fade`} style={{ "--intro-delay": "120ms" } as React.CSSProperties}>
          <span className={styles.dot} aria-hidden="true" />
          {profile.status}
        </p>
      </div>

      <div className={`${styles.corners} intro-fade`} style={{ "--intro-delay": "240ms" } as React.CSSProperties}>
        <p className={styles.cornerLeft}>{profile.hero.cornerLeft}</p>
        <a className={styles.scroll} href="#profile">
          Scroll
          <span className={styles.scrollLine} aria-hidden="true" />
        </a>
        <p className={styles.cornerRight}>{profile.hero.cornerRight}</p>
      </div>
    </section>
  );
}
