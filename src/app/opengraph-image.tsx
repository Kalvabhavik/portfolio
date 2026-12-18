import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Kalva Bhavik — AI Engineer & Distributed Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #e8eff6 0%, #edf1f2 48%, #f2efe9 100%)",
          color: "#111115",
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
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                background: "#111115",
                color: "#f7f5ef",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: 800,
              }}
            >
              KB
            </div>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              Kalva Bhavik
            </span>
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              background: "#6324f2",
              color: "#ffffff",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            AI Engineer · Distributed Systems
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
            }}
          >
            I build intelligent &amp; distributed systems.
          </div>
          <div style={{ fontSize: "26px", color: "#5b5c66", lineHeight: 1.35 }}>
            B.Tech CSE at IIIT Dharwad · Minor in DS &amp; AI at IIT Guwahati ·
            LLMs, RAG, Biometric CV &amp; Flutter
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(17,17,21,0.1)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#5b5c66",
          }}
        >
          <span>github.com/Kalvabhavik</span>
          <span
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              background: "#b6ff46",
              color: "#111115",
              fontWeight: 700,
            }}
          >
            12+ Shipped Systems
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
