import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

// Ikon tab browser: monogram "A" dengan huruf serif yang sama seperti logo Anjeli Henna
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const font = await readFile(path.join(process.cwd(), "assets/fonts/CormorantGaramond-SemiBold.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fbf5ee",
          color: "#5a2a18",
          fontSize: 54,
          fontFamily: "Cormorant",
          borderRadius: 14,
          border: "3px solid #5a2a18",
          paddingBottom: 4,
        }}
      >
        A
      </div>
    ),
    { ...size, fonts: [{ name: "Cormorant", data: font, weight: 600, style: "normal" }] },
  );
}
