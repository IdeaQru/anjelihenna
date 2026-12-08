import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

// Ikon layar utama iPhone/iPad: wordmark "Anjeli Henna"
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const font = await readFile(path.join(process.cwd(), "assets/fonts/CormorantGaramond-SemiBold.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#fbf5ee",
          color: "#5a2a18",
          fontFamily: "Cormorant",
          lineHeight: 1,
        }}
      >
        <div style={{ fontSize: 58, display: "flex" }}>Anjeli</div>
        <div style={{ fontSize: 58, display: "flex", color: "#b4532a" }}>Henna</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Cormorant", data: font, weight: 600, style: "normal" }] },
  );
}
