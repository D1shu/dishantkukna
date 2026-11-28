import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

/**
 * Generated favicon displaying Dishant Patel's "DP" monogram.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 8,
          background: "linear-gradient(135deg, #07080c 0%, #1e1b4b 100%)",
          border: "1.5px solid #6366f1",
          color: "#f3f4f6",
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "-0.03em",
        }}
      >
        {profile.initials}
      </div>
    ),
    { ...size }
  );
}
