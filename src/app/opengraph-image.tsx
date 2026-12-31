import { ImageResponse } from "next/og";

export const alt =
  "Shariyer Shazan — Lead Software & DevOps Engineer at YouFresh LLC (Grovr: Health 360)";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "56px 64px",
          backgroundColor: "#08090d",
          backgroundImage:
            "radial-gradient(ellipse 75% 55% at 50% -10%, rgba(56, 189, 248, 0.22), transparent 70%), radial-gradient(circle at 88% 85%, rgba(16, 185, 129, 0.14), transparent 55%)",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Top Status Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              color: "#34d399",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#34d399",
              }}
            />
            <span>YouFresh LLC · Grovr: Health 360 (Play Store &amp; App Store)</span>
          </div>

          <div
            style={{
              display: "flex",
              color: "#38bdf8",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            &lt;Shazan /&gt;
          </div>
        </div>

        {/* Center Identity */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          <div
            style={{
              fontSize: "74px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            Shariyer Shazan
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#38bdf8",
              letterSpacing: "-0.015em",
            }}
          >
            Lead Software &amp; DevOps Engineer
          </div>
          <div
            style={{
              fontSize: "23px",
              color: "#cbd5e1",
              lineHeight: 1.4,
              maxWidth: "980px",
            }}
          >
            Building Grovr: Health 360 at YouFresh LLC · NestJS Core Contributor (3 Merged PRs) ·
            AWS EKS, Kubernetes, Terraform, React Native &amp; Distributed Systems
          </div>
        </div>

        {/* Bottom Credential Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {[
              "NestJS Core",
              "AWS EKS & k3s",
              "Terraform & Ansible",
              "React Native (Expo)",
              "LiveKit & AI",
            ].map((tag) => (
              <div
                key={tag}
                style={{
                  padding: "8px 16px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#e2e8f0",
                  fontSize: "18px",
                  fontWeight: 500,
                }}
              >
                {tag}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: "18px",
              color: "#94a3b8",
            }}
          >
            shariyer-shazan.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
