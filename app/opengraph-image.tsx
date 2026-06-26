import { ImageResponse } from "next/og";

export const alt =
  "Travel Solution — Economy & Business Class Flights for Less";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "linear-gradient(135deg,#0e2347,#12294e,#0e2347)",
          color: "#f5f8fc",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            fontSize: 40,
            letterSpacing: 8,
            color: "#c9a24b",
            textTransform: "uppercase",
          }}
        >
          Travel Solution
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            marginTop: 24,
            textAlign: "center",
            maxWidth: 900,
            lineHeight: 1.15,
          }}
        >
          Fly Economy &amp; Business Class For Less
        </div>
      </div>
    ),
    { ...size }
  );
}
