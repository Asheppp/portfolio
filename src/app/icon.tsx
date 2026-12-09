import { ImageResponse } from "next/og";
import { OgKeycap } from "@/lib/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Monochrome keycap: black on white, with the blue dot. */
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
      }}
    >
      <OgKeycap size={58} />
    </div>,
    size,
  );
}
