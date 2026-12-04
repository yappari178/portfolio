import { Arrow } from "@/components/ui/Arrow/Arrow";
import { Fragment } from "react";
import { opticalIndent } from "@/lib/optical";
import { getProfile, getSection } from "@/lib/content";
import { EmailCard } from "./EmailCard";
import styles from "./Contact.module.css";

/** 反転（黒背景）セクション。Email / 職務経歴書 / GitHub の3つだけで、フォームは置かない */
export async function Contact() {
  const { contact, links } = await getProfile();
  const section = getSection("contact");

  return (
    <section
      data-tone="3"
      id="contact"
      className={styles.contact}
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className={styles.top}>
          <p className={`label ${styles.label}`}>Contact</p>
          <p className={`figure ${styles.num}`} aria-hidden="true">
            {section.num} / {String(section.total).padStart(2, "0")}
          </p>
        </div>

        <h2
          id="contact-title"
          className={styles.heading}
          data-spec="font"
          // 1行目の T の余白ぶん左に寄せる（text-indent なので1行目だけ）
          style={{ textIndent: opticalIndent(contact.heading[0]) }}
        >
          {contact.heading.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br className="br-pc" />}
              {i > 0 && " "}
              {line}
            </Fragment>
          ))}
        </h2>
        <p className={styles.message}>{contact.message}</p>

        <ul className={styles.cards}>
          <li>
            <EmailCard
              email={links.email}
              className={`${styles.card} ${styles.main}`}
              arrowClassName={styles.arrow}
            >
              <span className={styles.cardLabel}>Email</span>
              <span className={styles.cardName}>{links.email}</span>
            </EmailCard>
          </li>
          <li>
            <a href={links.resume} className={styles.card} download>
              <span className={styles.cardLabel}>Résumé</span>
              <span className={styles.cardName}>職務経歴書（PDF）</span>
              <span className={styles.arrow} aria-hidden="true">
                <Arrow dir="down" />
              </span>
            </a>
          </li>
          <li>
            <a
              href={links.github}
              className={styles.card}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.cardLabel}>Code</span>
              <span className={styles.cardName}>
                GitHub
                <span className="visually-hidden">
                  （新しいタブで開きます）
                </span>
              </span>
              <span className={styles.arrow} aria-hidden="true">
                <Arrow dir="up-right" />
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
