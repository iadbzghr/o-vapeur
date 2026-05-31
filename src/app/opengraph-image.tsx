import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "O Vapeur Casablanca";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "radial-gradient(circle at 80% 0%, rgba(0,230,118,0.35), transparent 45%), #0a0a0a",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            color: "#00e676",
            fontSize: 30,
            fontWeight: 600,
          }}
        >
          Casablanca, Maroc
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 110,
            fontWeight: 800,
            marginTop: 24,
            lineHeight: 1.05,
          }}
        >
          O&nbsp;<span style={{ color: "#00e676" }}>Vapeur</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 38,
            color: "#a0a0a0",
            marginTop: 24,
            maxWidth: 900,
          }}
        >
          Puffs, cigarettes électroniques & e-liquides livrés rapidement via
          Glovo.
        </div>
      </div>
    ),
    { ...size }
  );
}
