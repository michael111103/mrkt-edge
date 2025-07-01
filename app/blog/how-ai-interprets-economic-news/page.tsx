import { AiNewsInterpretation } from "@/app/components/blog-posts/how-ai-interprets-economic-news";
import { Metadata } from "next";

const blogTitle = "How AI Turns Economic News & Events Into Smarter Trades";
const blogDescription =
  "Learn how MRKT's AI analyzes economic news and global events in real time to give traders fast, actionable trade insights — before the market moves.";
const blogUrl = "https://www.mrktedge.ai/blog/how-ai-interprets-economic";
const previewImage = "https://www.mrktedge.ai/how-ai-interprets.png";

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
      <AiNewsInterpretation />
    </div>
  );
}
