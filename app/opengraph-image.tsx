import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "MRKT - AI-Powered Market Analysis Platform";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  try {
    return new ImageResponse(
      (
        <div
          style={{
            background: "linear-gradient(to bottom right, #000000, #1a1a1a)",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px",
            gap: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "80px",
              fontWeight: "bold",
              color: "white",
              letterSpacing: "-0.05em",
            }}
          >
            MRKT
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "40px",
              color: "#a855f7",
              textAlign: "center",
              maxWidth: "800px",
              lineHeight: 1.2,
            }}
          >
            Master Global Markets with AI Insights
          </div>
        </div>
      ),
      {
        ...size,
      }
    );
  } catch (e) {
    console.log(`${e.message}`);
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}
