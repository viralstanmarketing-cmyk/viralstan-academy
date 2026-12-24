import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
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
          justifyContent: "center",
          padding: "80px",
          color: "white",
          background:
            "radial-gradient(circle at 15% 90%, rgba(255,45,117,0.45), transparent 45%), radial-gradient(circle at 90% 15%, rgba(34,211,238,0.35), transparent 45%), #0b0b1a",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 6, textTransform: "uppercase", color: "#ff7aa8" }}>
          Mohali • Online
        </div>
        <div style={{ marginTop: 24, fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>
          {siteConfig.name}
        </div>
        <div style={{ marginTop: 28, fontSize: 36, color: "rgba(255,255,255,0.82)", maxWidth: 900 }}>
          {siteConfig.tagline}
        </div>
      </div>
    ),
    size,
  );
}
