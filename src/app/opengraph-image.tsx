import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "课堂计分板 - 在线小组竞赛积分工具";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 48,
          background: "linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #fbbf24 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 80, fontWeight: 900, marginBottom: 16 }}>🏆</div>
        <div style={{ fontSize: 64, fontWeight: 800, marginBottom: 12 }}>课堂计分板</div>
        <div style={{ fontSize: 28, opacity: 0.85 }}>在线小组竞赛积分工具</div>
        <div
          style={{
            marginTop: 40,
            fontSize: 20,
            opacity: 0.6,
            letterSpacing: 2,
          }}
        >
          score.toolboxlite.com
        </div>
      </div>
    ),
    { ...size }
  );
}
