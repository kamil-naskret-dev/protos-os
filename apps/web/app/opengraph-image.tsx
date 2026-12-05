import { ImageResponse } from "next/og";

export const alt = "protos-os — Twój osobisty system operacyjny";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1a0a3c 0%, #2d1570 50%, #3d1fa0 100%)",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Gem icon */}
      <svg width="96" height="96" viewBox="0 0 100 100">
        <rect width="100" height="100" rx="22" fill="#7051DC" />
        <path d="M50 16 L82 38 L50 52 Z" fill="#E7E2FB" opacity="0.7" />
        <path d="M18 38 L50 52 L50 16 Z" fill="#B9A4F1" opacity="0.6" />
        <path d="M18 38 L18 62 L50 52 Z" fill="#977DEA" opacity="0.8" />
        <path d="M82 38 L82 62 L50 52 Z" fill="#B9A4F1" opacity="0.5" />
        <path d="M18 62 L50 84 L82 62 L50 52 Z" fill="#E7E2FB" opacity="0.4" />
      </svg>

      {/* Title */}
      <div
        style={{
          marginTop: 36,
          fontSize: 72,
          fontWeight: 700,
          color: "#E7E2FB",
          letterSpacing: "-2px",
        }}
      >
        protos-os
      </div>

      {/* Tagline */}
      <div
        style={{
          marginTop: 20,
          fontSize: 28,
          color: "#977DEA",
          letterSpacing: "0.5px",
        }}
      >
        Twój osobisty system operacyjny
      </div>
    </div>,
    { ...size },
  );
}
