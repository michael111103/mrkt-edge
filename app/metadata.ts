import { Metadata } from "next";

const title = "MRKT - Master Global Markets with AI Insights";
const description =
  "Empowering retail traders to make smarter decisions with AI-powered macroeconomic and fundamental analysis. Get real-time market data and insights powered by artificial intelligence.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://mrktedge.ai", // Replace with your actual domain
    siteName: "MRKT",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@mrkt_ai", // Optional: Replace with your Twitter handle
  },
};
