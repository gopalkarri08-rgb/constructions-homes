import { ImageResponse } from "next/og";

export const alt = "Constructions.homes: check your home is built right, stage by stage";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The share card used when a page is posted on social media or in messages. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f7f5f0", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="7" fill="#0f2233" />
            <path d="M7 23.5V14.2L16 8l9 6.2V23.5" fill="none" stroke="#fb923c" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M12.6 17.4l2.4 2.4 4.6-4.8" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700, color: "#0f2233" }}>
            Constructions<span style={{ color: "#c2410c" }}>.homes</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 68, fontWeight: 800, color: "#0f2233", lineHeight: 1.1, maxWidth: 1000 }}>
            Check your home is built right, stage by stage.
          </div>
          <div style={{ fontSize: 32, color: "#4b5b6b", maxWidth: 1000 }}>
            Checklists, red flags and questions for US homeowners building, renovating, adding on or buying new.
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26, color: "#0f2233" }}>
          {["Before it is covered up", "Before you pay", "In plain English"].map((label) => (
            <div key={label} style={{ display: "flex", padding: "10px 20px", borderRadius: 999, background: "#ffffff", border: "2px solid #e3e0d8" }}>{label}</div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
