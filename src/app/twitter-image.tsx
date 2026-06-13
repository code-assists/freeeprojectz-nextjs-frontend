import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "FreeProjectz — Premium Student Projects with Source Code";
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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0a0f1e 0%, #1a0a2e 50%, #0a1628 100%)",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "20%",
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(79,70,229,0.25), transparent 70%)",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "80px",
            height: "80px",
            borderRadius: "20px",
            background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
            marginBottom: "24px",
            boxShadow: "0 8px 32px rgba(79,70,229,0.4)",
          }}
        >
          <span style={{ fontSize: "36px", color: "white", fontWeight: "bold", fontFamily: "monospace" }}>
            {"</>"}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", marginBottom: "12px" }}>
          <span style={{ fontSize: "64px", fontWeight: 800, color: "white", letterSpacing: "-1px" }}>
            Free
          </span>
          <span style={{ fontSize: "64px", fontWeight: 800, color: "#818cf8", letterSpacing: "-1px" }}>
            Projectz
          </span>
        </div>
        <span style={{ fontSize: "24px", color: "#94a3b8", fontWeight: 500 }}>
          Premium Student Projects with Source Code
        </span>
      </div>
    ),
    { ...size }
  );
}
