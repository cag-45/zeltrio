import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "36px",
          background: "#ffffff",
          border: "5px solid #0077e6",
        }}
      >
        {/* Orbital swoosh ring */}
        <div
          style={{
            position: "absolute",
            width: "140px",
            height: "50px",
            borderRadius: "50%",
            border: "4px solid #0084ff",
            transform: "rotate(-22deg)",
            opacity: 0.9,
          }}
        />
        {/* Monogram Z */}
        <div
          style={{
            color: "#031a3b",
            fontSize: 98,
            fontWeight: 900,
            fontFamily: "sans-serif",
            display: "flex",
          }}
        >
          <span>Z</span>
        </div>
        {/* Tech squares */}
        <div
          style={{
            position: "absolute",
            top: "24px",
            right: "26px",
            width: "14px",
            height: "14px",
            borderRadius: "2px",
            background: "#0084ff",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "20px",
            right: "44px",
            width: "14px",
            height: "14px",
            borderRadius: "2px",
            background: "#005bb5",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
