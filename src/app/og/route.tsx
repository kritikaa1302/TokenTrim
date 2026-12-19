
import { ImageResponse } from "next/og";

export const runtime = "nodejs";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0b1020",
          color: "white",
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            fontSize: 32,
            color: "#60a5fa",
            fontWeight: 700,
            marginBottom: 35,
          }}
        >
          TOKENTRIM
        </div>

        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.15,
            maxWidth: "950px",
          }}
        >
          Optimize your AI spending.
        </div>

        <div
          style={{
            fontSize: 30,
            color: "#cbd5e1",
            marginTop: 30,
          }}
        >
          Compare models. Reduce costs. Build smarter.
        </div>

        <div
          style={{
            fontSize: 22,
            color: "#60a5fa",
            marginTop: 65,
          }}
        >
          AI COST OPTIMIZATION REPORT
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
