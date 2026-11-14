import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export async function GET() {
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
          border: "2px solid #0077e6",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "25px",
            height: "9px",
            borderRadius: "50%",
            border: "1.5px solid #0084ff",
            transform: "rotate(-22deg)",
            opacity: 0.9,
          }}
        />
        <div
          style={{
            color: "#031a3b",
            fontSize: 19,
            fontWeight: 900,
            fontFamily: "sans-serif",
            display: "flex",
          }}
        >
          <span>Z</span>
        </div>
        <div
          style={{
            position: "absolute",
            top: "4px",
            right: "4px",
            width: "3px",
            height: "3px",
            background: "#0084ff",
          }}
        />
      </div>
    ),
    {
      width: 32,
      height: 32,
      headers: {
        "Content-Type": "image/x-icon",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    }
  );
}
