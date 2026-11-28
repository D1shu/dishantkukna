import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

/**
 * Generated Apple touch icon displaying Dishant Patel's "DP" monogram.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 36,
          background: "linear-gradient(135deg, #07080c 0%, #1e1b4b 100%)",
          color: "#f3f4f6",
          fontSize: 80,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        {profile.initials}
      </div>
    ),
    { ...size }
  );
}
