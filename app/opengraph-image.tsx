import { ImageResponse } from "next/og";
import { signatureData } from "@/components/Signature/signature-data";

export const alt =
  "Taishi Inaba — Frontend Engineer, with a background in design";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * OGP 画像（サイン + 肩書き）。ビルド時に1回だけ生成される。
 * サインはフッターと同じ完成形のパス（signature-data.ts）を SVG 画像として埋め込む
 */
export default async function OpengraphImage() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${signatureData.viewBox}"><path fill="#141414" fill-rule="evenodd" d="${signatureData.ink}"/></svg>`;
  const src = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#FBFBFA",
        color: "#141414",
        position: "relative",
      }}
    >
      {/* viewBox 1980 × 530 */}
      <img src={src} width={860} height={230} alt="" />
      <div style={{ marginTop: 48, fontSize: 32, display: "flex" }}>
        Frontend Engineer
        <span style={{ color: "#737373", marginLeft: 12 }}>
          — with a background in design
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          bottom: 48,
          fontSize: 18,
          letterSpacing: 3,
          color: "#737373",
        }}
      >
        PORTFOLIO 2026
      </div>
    </div>,
    size,
  );
}
