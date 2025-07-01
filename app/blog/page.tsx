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
          {/* AI News Interpretation Post */}
          <Link
            href="/blog/how-ai-interprets-economic-news"
            className="group block"
          >
            <div className="aspect-[16/9] relative w-full mb-6 overflow-hidden rounded-lg">
              <Image
                src="/how-ai-interprets.png"
                alt="AI Interprets Economic News"
                fill
                className="object-contain bg-zinc-900 transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <div className="space-y-3">
              <h2 className="text-xl font-medium text-white group-hover:text-zinc-300 transition-colors">
                How AI Turns Economic News & Events Into Smarter Trades
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-md text-zinc-400">June 30th, 2025</span>
                <span className="text-zinc-700">•</span>
                <span className="text-md text-zinc-400">7 min read</span>
              </div>
              <p className="text-zinc-400 line-clamp-2">
                Learn how MRKT uses AI to turn global headlines into actionable
                trading signals — helping you react faster and smarter in real
                time.
              </p>
            </div>
          </Link>

          {/* Trading Economic Events Post */}
          <Link href="/blog/trading-economic-events" className="group block">
            <div className="aspect-[16/9] relative w-full mb-6 overflow-hidden rounded-lg">
              <Image
                src="/trading-economic-events.png"
                alt="Trading Economic Events"
                fill
                className="object-contain bg-zinc-900 transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <div className="space-y-3">
              <h2 className="text-xl font-medium text-white group-hover:text-zinc-300 transition-colors">
                Trading Economic Events: How Smart Traders Use Forecast vs.
                Actual Data to Predict Market Moves
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-md text-zinc-400">June 30th, 2025</span>
                <span className="text-zinc-700">•</span>
                <span className="text-md text-zinc-400">7 min read</span>
              </div>
              <p className="text-zinc-400 line-clamp-2">
                Learn why market reactions — not just the data — drive price
                action. Discover how to trade economic news like a pro with
                MRKT's insights and real-time tools.
              </p>
            </div>
          </Link>

          {/* Bloomberg Post */}
          <Link href="/blog/bloomberg" className="group block">
            <div className="aspect-[16/9] relative w-full mb-6 overflow-hidden rounded-lg">
              <Image
                src="/bloomberg-alternative-blog.png"
                alt="Bloomberg Alternative MRKT"
                fill
                className="object-contain bg-zinc-900 transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <div className="space-y-3">
              <h2 className="text-xl font-medium text-white group-hover:text-zinc-300 transition-colors">
                MRKT: The Best Bloomberg Terminal Alternative for Traders in
                2025
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-md text-zinc-400">June 30th, 2025</span>
                <span className="text-zinc-700">•</span>
                <span className="text-md text-zinc-400">6 min read</span>
              </div>
              <p className="text-zinc-400 line-clamp-2">
                Discover why MRKT is becoming the top choice for traders who
                need fast, AI-powered market intelligence — without the $30,000
                price tag of legacy platforms.
              </p>
            </div>
          </Link>

          {/* AI in Financial Markets Post */}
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
                analysis. Learn how MRKT's cutting-edge AI solutions are shaping
                the future of investing.
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
