import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iPhone のホーム画面用アイコン（角丸は OS 側で付く） */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#141414",
        color: "#F4F4F2",
        fontSize: 96,
        fontWeight: 700,
        letterSpacing: -4,
      }}
    >
      Ti
    </div>,
    size,
  );
}
