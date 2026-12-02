import { ImageResponse } from "next/og";
import { personal } from "@/content/site";

export const alt = personal.seoTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0a0a0b",
          backgroundImage:
            "radial-gradient(circle at 80% 0%, rgba(200,240,60,0.16), transparent 55%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 64px 64px, 64px 64px",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#c8f03c",
              color: "#0a0a0b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            AD
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#a1a1aa" }}>
            {personal.name} — {personal.role}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 84,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1.02,
              maxWidth: 980,
            }}
          >
            <span style={{ color: "#6b6b74" }}>From business problem&nbsp;</span>
            <span>to working solution.</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 28, fontSize: 22, color: "#6b6b74" }}>
          <span>aryandub.vercel.app</span>
          <span style={{ color: "#c8f03c" }}>●</span>
          <span>Business + IT · 3 products delivered · Penn State IST</span>
        </div>
      </div>
    ),
    size
  );
}
