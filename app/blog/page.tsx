import Link from "next/link";
import Image from "next/image";

export default function BlogPage() {
  return (
    <div className="container max-w-2xl mx-auto px-4 mt-4">
      <div className="relative">
        <h1 className="text-4xl font-normal mb-12 text-left text-white">
          Latest Posts
        </h1>
      </div>
      <div className="prose prose-invert mx-auto">
        <div className="space-y-8">
          <Link
            href="/blog/how-ai-is-revolutionizing-financial-markets-in-2025"
            className="group block"
          >
            <div className="aspect-[16/9] relative w-full mb-6 overflow-hidden rounded-lg">
              <Image
                src="/ai_in_markets.png"
                alt="AI in Financial Markets"
                fill
                className="object-contain bg-zinc-900 transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <div className="space-y-3">
              <h2 className="text-xl font-medium text-white group-hover:text-zinc-300 transition-colors">
                How AI is Revolutionizing Financial Markets in 2025
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-md text-zinc-400">March 17th, 2025</span>
                <span className="text-zinc-700">•</span>
                <span className="text-md text-zinc-400">5 min read</span>
              </div>
              <p className="text-zinc-400 line-clamp-2">
                Discover how AI is transforming financial markets with
                predictive analytics, real-time processing, and sentiment
                analysis. Learn how MRKT&apos;s cutting-edge AI solutions are
                shaping the future of investing.
              </p>
            </div>
          </Link>

          {/* Add more blog post cards here as they become available */}
        </div>
      </div>
    </div>
  );
}
