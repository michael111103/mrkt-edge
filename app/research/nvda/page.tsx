import { NvdaCardsSection } from "@/app/components/research-post/nvda";
import { Metadata } from "next";

const blogTitle = "$NVDA Hits $4 Trillion: Key Drivers Behind the Surge";
const blogDescription =
  "Explore why NVIDIA's market cap crossed $4T — from AI chip demand to strategic growth moves.";
const blogUrl = "https://www.mrktedge.ai/research/nvda";
const previewImage = "https://www.mrktedge.ai/nvda-4t-preview.png";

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
    <div className="max-w-6xl mx-auto px-4 py-12">
      <NvdaCardsSection />
    </div>
  );
}
