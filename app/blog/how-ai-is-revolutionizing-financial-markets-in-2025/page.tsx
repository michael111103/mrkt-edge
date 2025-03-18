import { AIRevolutionizingMarketsPost } from "@/app/components/blog-posts/how-ai-is-revolutionizing-financial-markets-in-2025";
import { Metadata } from "next";

const blogTitle = "How AI is Revolutionizing Financial Markets in 2025";
const blogDescription =
  "Discover how artificial intelligence is transforming financial markets in 2025. Learn about predictive analytics, real-time data processing, and sentiment analysis in trading.";
const blogUrl =
  "https://www.mrktedge.ai/blog/how-ai-is-revolutionizing-financial-markets-in-2025";
const previewImage = "https://www.mrktedge.ai/ai_in_markets.png";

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
      <AIRevolutionizingMarketsPost />
    </div>
  );
}
