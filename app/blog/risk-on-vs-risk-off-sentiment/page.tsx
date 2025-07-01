import { RiskSentimentGuidePost } from "@/app/components/blog-posts/risk-on-vs-risk-off-sentiment";
import { Metadata } from "next";

const blogTitle = "What is Risk-On vs. Risk-Off Sentiment? A Guide for Traders";
const blogDescription =
  "Learn how to identify risk-on vs. risk-off sentiment shifts to align with global market flows and trade smarter across forex, equities, and commodities.";
const blogUrl =
  "https://www.mrktedge.ai/blog/risk-on-vs-risk-off-sentiment";
const previewImage = "https://www.mrktedge.ai/riskonriskoff.png";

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
      <RiskSentimentGuidePost />
    </div>
  );
}
