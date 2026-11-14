import { ImageResponse } from "next/og";

export const size = {
  width: 96,
  height: 96,
};

export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: "50%",
          background: "#ffffff",
          border: "4px solid #2563eb",
        }}
      >
        {/* Orbital swoosh ring */}
        <div
          style={{
            position: "absolute",
            width: "74px",
            height: "26px",
            borderRadius: "50%",
            border: "3px solid #3b82f6",
            transform: "rotate(-22deg)",
            opacity: 0.9,
          }}
        />
        {/* Monogram Z */}
        <div
          style={{
            color: "#102a43",
            fontSize: 54,
            fontWeight: 900,
            fontFamily: "sans-serif",
            display: "flex",
          }}
        >
          <span>Z</span>
        </div>
        {/* Tech square node */}
        <div
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            width: "8px",
            height: "8px",
            background: "#2563eb",
            borderRadius: "2px",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
