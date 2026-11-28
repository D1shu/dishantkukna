import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.headline}`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

/**
 * Generated Open Graph / Twitter share card image (1200x630 PNG).
 */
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
          backgroundColor: "#07080c",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(99, 102, 241, 0.35), transparent 45%), radial-gradient(circle at 15% 85%, rgba(79, 70, 229, 0.2), transparent 50%)",
          color: "#f3f4f6",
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
              gap: 14,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                backgroundColor: "rgba(99, 102, 241, 0.2)",
                border: "1.5px solid rgba(129, 140, 248, 0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 700,
                color: "#818cf8",
              }}
            >
              {profile.initials}
            </div>
            <span style={{ fontSize: 24, fontWeight: 600, color: "#e5e7eb" }}>
              {profile.name}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 9999,
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              color: "#6ee7b7",
              fontSize: 18,
              fontWeight: 500,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                backgroundColor: "#10b981",
              }}
            />
            <span>{profile.availability.label}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 500,
              color: "#818cf8",
              lineHeight: 1.35,
            }}
          >
            {profile.headline}
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#9ca3af",
              lineHeight: 1.5,
              maxWidth: 960,
            }}
          >
            {profile.shortBio}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: 24,
            fontSize: 20,
            color: "#9ca3af",
          }}
        >
          <span>{profile.location}</span>
          <span style={{ color: "#818cf8" }}>{profile.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
