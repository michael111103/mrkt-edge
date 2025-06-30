import { BloombergPost } from "@/app/components/blog-posts/bloomberg";
import { Metadata } from "next";

const blogTitle = "MRKT: The Best Bloomberg Terminal Alternative for Traders in 2025";
const blogDescription =
  "Discover why MRKT is becoming the top choice for traders who need fast, AI-powered market intelligence — without the $30,000 price tag of legacy platforms.";
const blogUrl =
  "https://www.mrktedge.ai/blog/bloomberg";
const previewImage = "https://www.mrktedge.ai/mrktbestterminal.png";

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
      <BloombergPost />
    </div>
  );
}
