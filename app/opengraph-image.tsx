import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Harsh Mhatre — Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(circle at 80% 20%, rgba(99, 102, 241, 0.28), transparent 45%), radial-gradient(circle at 15% 85%, rgba(56, 189, 248, 0.16), transparent 40%), #09090b",
          padding: "64px 72px",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            Harsh Mhatre<span style={{ color: "#818cf8" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#a5b4fc",
              background: "rgba(99, 102, 241, 0.12)",
              border: "1px solid rgba(129, 140, 248, 0.3)",
              padding: "8px 18px",
              borderRadius: 999,
            }}
          >
            Open for SDE Internships
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            Full-Stack Developer
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#d4d4d8",
              maxWidth: 920,
              lineHeight: 1.35,
            }}
          >
            Building scalable web apps with React, Next.js, Node.js, Express,
            and MongoDB — from REST APIs to pixel-clean interfaces.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 28,
            fontSize: 22,
            color: "#a1a1aa",
          }}
        >
          <div>TripMate • Ecom-MERN • Supportify • Linkzaar</div>
          <div style={{ color: "#e4e4e7" }}>harshmhatre.vercel.app</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}