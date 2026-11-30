import type { ReactNode } from "react";
import { opticalIndent } from "@/lib/optical";
import { getSection } from "@/lib/content";
import type { Section } from "@/content/navigation";
import styles from "./SectionHead.module.css";
import { revealDelay } from "@/lib/reveal";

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
    <div className={styles.head}>
      <h2
        id={`${id}-title`}
        className={styles.title}
        data-spec="font"
        data-reveal="wipe"
        // 1文字目の余白ぶん左に寄せ、上の罫線の左端と揃える（lib/optical.ts）
        style={{
          textIndent: opticalIndent(
            typeof title === "string" ? title : title ? "" : section.label,
          ),
        }}
      >
        {/* 見出しの文字はひとまとまりに（flex の子に分かれると単語の間に gap が入るため） */}
        <span>{title ?? section.label}</span>
        {count !== undefined && (
          <sup className={styles.count}>({pad(count)})</sup>
        )}
      </h2>
      <p
        className={styles.num}
        aria-hidden="true"
        data-reveal="up"
        style={revealDelay(0, 0, 0.3)}
      >
        {section.num} / {pad(section.total)}
      </p>
    </div>
  );
}
