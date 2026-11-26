import { Fragment } from "react";
import { signatureData } from "./signature-data";
import { SignatureAnimator } from "./SignatureAnimator";
import styles from "./Signature.module.css";

type Props = {
  /** 同じページに複数置くときに clipPath / mask の id が重ならないようにする */
  idPrefix?: string;
  /** true で読み込み時に書き順どおり再生する。false なら完成形を表示 */
  animate?: boolean;
  className?: string;
};

/**
 * 手書きサイン。
 * SVG 本体（約 75KB のパスデータ）はサーバーで HTML として出力し、
 * クライアントには再生ロジック（SignatureAnimator）だけを送る。
 */
export function Signature({ idPrefix = "sig", animate = false, className }: Props) {
  const { viewBox, maskBox, ink, pieces } = signatureData;
  const inkId = `${idPrefix}-ink`;

  const svg = (
    <svg
      className={styles.svg}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <path id={inkId} fillRule="evenodd" d={ink} />
        {pieces.map((piece, i) => (
          <Fragment key={i}>
            <clipPath id={`${idPrefix}-c${i}`}>
              <path d={piece.clip} />
            </clipPath>
            <mask
              id={`${idPrefix}-m${i}`}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width={maskBox.width}
              height={maskBox.height}
            >
              <path
                className={styles.pen}
                data-pen=""
                data-s={piece.stroke}
                style={piece.width ? { strokeWidth: String(piece.width) } : undefined}
                d={piece.pen}
              />
            </mask>
          </Fragment>
        ))}
      </defs>
      {pieces.map((_, i) => (
        <use
          key={i}
          className={styles.ink}
          href={`#${inkId}`}
          clipPath={`url(#${idPrefix}-c${i})`}
          mask={`url(#${idPrefix}-m${i})`}
        />
      ))}
    </svg>
  );

  const rootClass = [styles.root, animate ? styles.animated : "", className].filter(Boolean).join(" ");

  return animate ? (
    <SignatureAnimator className={rootClass}>{svg}</SignatureAnimator>
  ) : (
    <div className={rootClass}>{svg}</div>
  );
}
