import { ImageResponse } from "next/og";

export const alt = "Lumen: uptime monitoring and status pages for small teams";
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
          justifyContent: "space-between",
          padding: 80,
          background: "#ffd23f",
          color: "#0e2f2a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 600 }}>
          Lumen
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.05, maxWidth: 980 }}>
            Know your site is down before your users do.
          </div>
          <div style={{ fontSize: 32, color: "#0e2f2a" }}>Uptime monitoring and status pages for small teams</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: 28, borderRadius: 32, background: "#0d332d" }}>
          {Array.from({ length: 36 }, (_, i) => (
            <div key={i} style={{ width: 16, height: 28, borderRadius: 8, background: i === 25 ? "#ff6f5b" : "#ffd23f" }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
