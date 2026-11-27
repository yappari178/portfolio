import type { ReactNode } from "react";
import { getSection } from "@/lib/content";
import type { Section } from "@/content/navigation";
import styles from "./SectionHead.module.css";

type Props = {
  id: Section["id"];
  /** 省略時は content/navigation.ts のラベル */
  title?: ReactNode;
  /** 見出しの右肩に「(03)」のように件数を出す */
  count?: number;
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * セクション見出し（上に黒い罫線、右に「01 / 05」）。
 * h2 の id は `${id}-title`。section の aria-labelledby で参照する
 */
export function SectionHead({ id, title, count }: Props) {
  const section = getSection(id);

  return (
    <div className={styles.head} data-spec="border">
      <h2 id={`${id}-title`} className={styles.title} data-spec="font">
        {title ?? section.label}
        {count !== undefined && (
          <sup className={styles.count}>({pad(count)})</sup>
        )}
      </h2>
      <p className={styles.num} aria-hidden="true">
        {section.num} / {pad(section.total)}
      </p>
    </div>
  );
}
