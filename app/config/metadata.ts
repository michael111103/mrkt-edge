import type { Metadata } from "next";

const title = "MRKT - Your edge in the financial markets. Powered by AI.";
const description =
  "Empowering retail traders to make smarter decisions with AI-powered macroeconomic and fundamental analysis.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mrktedge.ai"),
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "MRKT",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://mrktedge.ai/cover3.png",
        width: 1200,
        height: 630,
        alt: "MRKT - Trade with AI-Market Insights & Data",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@mrkt_ai",
    images: ["https://mrktedge.ai/cover3.png"],
  },
};
