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
        {/* Decorative orbs */}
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
            position: "absolute",
            bottom: "10%",
            right: "15%",
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, rgba(124,58,237,0.2), transparent 70%)",
            borderRadius: "50%",
          }}
        />

        {/* Code icon */}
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

        {/* Brand */}
        <div style={{ display: "flex", alignItems: "baseline", marginBottom: "12px" }}>
          <span style={{ fontSize: "64px", fontWeight: 800, color: "white", letterSpacing: "-1px" }}>
            Free
          </span>
          <span style={{ fontSize: "64px", fontWeight: 800, color: "#818cf8", letterSpacing: "-1px" }}>
            Projectz
          </span>
        </div>

        {/* Tagline */}
        <span style={{ fontSize: "24px", color: "#94a3b8", fontWeight: 500, marginBottom: "32px" }}>
          Premium Student Projects with Source Code
        </span>

        {/* Tech badges */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "32px" }}>
          {[
            { name: "PHP", color: "#c4b5fd", bg: "rgba(119,123,180,0.25)" },
            { name: "Java", color: "#fcd34d", bg: "rgba(237,139,0,0.25)" },
            { name: "Python", color: "#93c5fd", bg: "rgba(55,118,171,0.25)" },
            { name: "React", color: "#67e8f9", bg: "rgba(97,218,251,0.25)" },
            { name: "Node.js", color: "#86efac", bg: "rgba(51,153,51,0.25)" },
            { name: "Angular", color: "#fca5a5", bg: "rgba(221,0,49,0.25)" },
          ].map((tech) => (
            <div
              key={tech.name}
              style={{
                padding: "8px 20px",
                borderRadius: "20px",
                background: tech.bg,
                color: tech.color,
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              {tech.name}
            </div>
          ))}
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: "64px", alignItems: "center" }}>
          {[
            { value: "1,200+", label: "Projects" },
            { value: "20+", label: "Technologies" },
            { value: "50K+", label: "Students Served" },
          ].map((stat) => (
            <div key={stat.label} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontSize: "28px", fontWeight: 700, color: "white" }}>{stat.value}</span>
              <span style={{ fontSize: "13px", color: "#64748b" }}>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Bottom accent */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            width: "600px",
            height: "3px",
            borderRadius: "2px",
            background: "linear-gradient(90deg, #4f46e5, #7c3aed, #db2777)",
            opacity: 0.6,
          }}
        />

        {/* URL */}
        <span
          style={{
            position: "absolute",
            bottom: "16px",
            fontSize: "14px",
            color: "#475569",
            fontWeight: 500,
          }}
        >
          freeprojectz.com
        </span>
      </div>
    ),
    { ...size }
  );
}
