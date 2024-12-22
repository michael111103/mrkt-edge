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
    const imageData = await fetch(
      new URL("../public/cover.png", import.meta.url)
    ).then((res) => res.arrayBuffer());

    return new Response(imageData, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (e) {
    console.log(`${(e as Error).message}`);
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}
