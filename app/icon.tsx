import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 16,
          background: "linear-gradient(135deg, #09090b 0%, #312e81 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ffffff",
          borderRadius: 8,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          border: "1px solid rgba(129, 140, 248, 0.4)",
        }}
      >
        HM
      </div>
    ),
    {
      ...size,
    }
  );
}