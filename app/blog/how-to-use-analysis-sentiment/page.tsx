import { SentimentAnalysisPost } from "@/app/components/blog-posts/how-to-use-analysis-sentiment";
import { Metadata } from "next";

const blogTitle = "How to Use Sentiment Analysis in Stock, Forex, and Crypto Trading";
const blogDescription =
  "Learn how sentiment analysis helps you trade stocks, forex, and crypto more effectively — anticipate volatility, spot market emotion, and gain an edge.";
const blogUrl = "https://www.mrktedge.ai/blog/how-to-use-analysis-sentiment";
const previewImage = "https://www.mrktedge.ai/sentiment-analysis-trading.png";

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
      <SentimentAnalysisPost />
    </div>
  );
}
