import { Arrow } from "@/components/ui/Arrow/Arrow";
import Link from "next/link";
import { getProfile, getSections } from "@/lib/content";
import { GridSwitch } from "./GridSwitch";
import { MobileMenu } from "./MobileMenu";
import styles from "./Header.module.css";

/**
 * 固定ヘッダー。中身はサインを書き終わってからフェードインする（intro-fade）。
 * PC（1024px〜）はナビを横並び、それより狭い幅はメニューボタン＋全画面メニュー
 */
export async function Header() {
  const profile = await getProfile();
  const sections = getSections();
  return (
    <header className={styles.header}>
      <div className={`container intro-fade ${styles.bar}`}>
        <Link href="/" className={styles.logo}>
          {profile.name.en}
        </Link>

        <div className={styles.right}>
          <nav className={styles.nav} aria-label="メイン">
            <ul className={styles.links}>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className={`${styles.link} hover-line`}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.grid}>
            <GridSwitch />
          </div>

          <a
            href={profile.links.github}
            className={`${styles.github} hover-line`}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <Arrow dir="up-right" />
            <span className="visually-hidden">（新しいタブで開きます）</span>
          </a>

          <a href={profile.links.resume} className={styles.resume} download>
            Résumé<span className={styles.pdf}> (PDF)</span>{" "}
            <Arrow dir="down" className={styles.arrow} />
          </a>

          <div className={styles.menu}>
            <MobileMenu
              name={profile.name.en}
              sections={sections}
              links={profile.links}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
