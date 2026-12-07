import { ImageResponse } from "next/og";
import { portfolio } from "@/lib/portfolio";

export const alt = portfolio.site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { site } = portfolio;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0a0d14",
          color: "#efe6d2",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 8, color: "#d4af6a", textTransform: "uppercase" }}>
          The Library of
        </div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 16 }}>{site.name}</div>
        <div style={{ fontSize: 34, fontStyle: "italic", marginTop: 20, color: "#c9bfa9" }}>{site.tagline}</div>
        <div style={{ display: "flex", gap: 14, marginTop: 64 }}>
          {["#7a2e2a", "#2f4a3a", "#2b3a5c", "#6b4f2a", "#4a3a5a", "#3a4a4a"].map((c, i) => (
            <div key={c} style={{ width: 34, height: 140 + (i % 3) * 22, background: c, borderRadius: 3 }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
