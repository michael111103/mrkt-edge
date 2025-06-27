import { BloombergAlternativePost } from "@/app/components/blog-posts/best-bloomberg-alternative-in-2025";
import { Metadata } from "next";

const blogTitle =
  "Best Bloomberg Alternative in 2025: Why Traders Are Choosing MRKT";
const blogDescription =
  "Discover why MRKT is becoming the preferred choice over Bloomberg Terminal for traders in 2025. Learn about our AI-powered market research platform that offers institutional-grade intelligence at a fraction of the cost.";
const blogUrl =
  "https://www.mrktedge.ai/blog/best-bloomberg-alternative-in-2025";
const previewImage = "https://www.mrktedge.ai/bloomberg_alternative.png";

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
      <BloombergAlternativePost />
    </div>
  );
}
