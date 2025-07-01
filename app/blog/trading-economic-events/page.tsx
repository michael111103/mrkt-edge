import { TradingEconomicEvents } from "@/app/components/blog-posts/trading-economic-events";
import { Metadata } from "next";

const blogTitle =
  "Trading Economic Events: How Smart Traders Use Forecast vs. Actual Data to Predict Market Moves";
const blogDescription =
  "Learn how professional traders use market reactions — not just economic headlines — to gain a trading edge. Discover the power of expectations, surprises, and real-time reaction tracking.";
<<<<<<< HEAD
const blogUrl =
  "https://www.mrktedge.ai/blog/how-to-trade-economic-events";
const previewImage = "https://www.mrktedge.ai/marketreactions.png"; 
=======
const blogUrl = "https://www.mrktedge.ai/blog/trading-economic-events";
const previewImage = "https://www.mrktedge.ai/marketreactions.png";
>>>>>>> 9835aef79b5d50700f8461fcae28b415782e2105

export const metadata: Metadata = {
  title: `${blogTitle} | MRKT`,
  description: blogDescription,
  openGraph: {
    type: "article",
    title: blogTitle,
    description: blogDescription,
    url: blogUrl,
    images: [
      {
        url: previewImage,
        width: 1200,
        height: 630,
        alt: blogTitle,
      },
    ],
    siteName: "MRKT",
  },
  twitter: {
    card: "summary_large_image",
    site: "@MRKT_AI",
    creator: "@MRKT_AI",
    title: blogTitle,
    description: blogDescription,
    images: [previewImage],
  },
  authors: [{ name: "MRKT Research Team" }],
  alternates: {
    canonical: blogUrl,
  },
};

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <TradingEconomicEvents />
    </div>
  );
}
