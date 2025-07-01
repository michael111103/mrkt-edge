import Link from "next/link";
import Image from "next/image";

export default function BlogPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 mt-4">
      <div className="relative">
        <h1 className="text-4xl font-normal mb-12 text-left text-white">
          Latest Posts
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Sentiment Analysis Post */}
          <Link
            href="/blog/how-to-use-analysis-sentiment"
            className="group block bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors"
          >
            <div className="aspect-[16/9] relative w-full overflow-hidden">
              <Image
                src="/sentimentanalysis.png"
                alt="How to Use Sentiment Analysis in Stock, Forex, and Crypto Trading"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-6 space-y-3">
              <h2 className="text-xl font-medium text-white group-hover:text-zinc-300 transition-colors line-clamp-2">
                How to Use Sentiment Analysis in Stock, Forex, and Crypto Trading
              </h2>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-zinc-400">July 3rd, 2025</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400">9 min read</span>
              </div>
              <p className="text-zinc-400 line-clamp-3 text-sm">
                Learn how sentiment analysis gives you an edge by decoding market emotion — from stocks to forex to crypto. Spot fear, greed, and crowd psychology in real time.
              </p>
            </div>
          </Link>

          {/* Macroeconomic Events Post */}
          <Link
            href="/blog/how-to-trade-macroeconomic-events"
            className="group block bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors"
          >
            <div className="aspect-[16/9] relative w-full overflow-hidden">
              <Image
                src="/macroeconomicevents.png"
                alt="How to Trade Macroeconomic Events"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-6 space-y-3">
              <h2 className="text-xl font-medium text-white group-hover:text-zinc-300 transition-colors line-clamp-2">
                How to Trade Macroeconomic Events in Forex and Stock Markets
              </h2>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-zinc-400">July 2nd, 2025</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400">9 min read</span>
              </div>
              <p className="text-zinc-400 line-clamp-3 text-sm">
                Master how to trade key macroeconomic events — from CPI to central bank decisions — and anticipate market volatility across forex and stocks with confidence.
              </p>
            </div>
          </Link>

          {/* Risk Sentiment Post */}
          <Link
            href="/blog/risk-on-vs-risk-off-sentiment"
            className="group block bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors"
          >
            <div className="aspect-[16/9] relative w-full overflow-hidden">
              <Image
                src="/whatisriskonoff.png"
                alt="Risk-On vs. Risk-Off Sentiment Guide"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-6 space-y-3">
              <h2 className="text-xl font-medium text-white group-hover:text-zinc-300 transition-colors line-clamp-2">
                What is Risk-On vs. Risk-Off Sentiment? A Guide for Traders
              </h2>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-zinc-400">July 1st, 2025</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400">8 min read</span>
              </div>
              <p className="text-zinc-400 line-clamp-3 text-sm">
                Learn how to spot risk-on vs. risk-off sentiment shifts to trade smarter across forex, equities, and commodities — and align with global capital flows.
              </p>
            </div>
          </Link>

          {/* AI News Interpretation Post */}
          <Link
            href="/blog/how-ai-interprets-economic-news"
            className="group block bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors"
          >
            <div className="aspect-[16/9] relative w-full overflow-hidden">
              <Image
                src="/how-ai-interprets.png"
                alt="AI Interprets Economic News"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-6 space-y-3">
              <h2 className="text-xl font-medium text-white group-hover:text-zinc-300 transition-colors line-clamp-2">
                How AI Turns Economic News & Events Into Smarter Trades
              </h2>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-zinc-400">June 30th, 2025</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400">7 min read</span>
              </div>
              <p className="text-zinc-400 line-clamp-3 text-sm">
                Learn how MRKT uses AI to turn global headlines into actionable
                trading signals — helping you react faster and smarter in real
                time.
              </p>
            </div>
          </Link>

          {/* Trading Economic Events Post */}
          <Link href="/blog/trading-economic-events" className="group block bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors">
            <div className="aspect-[16/9] relative w-full overflow-hidden">
              <Image
                src="/trading-economic-events.png"
                alt="Trading Economic Events"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-6 space-y-3">
              <h2 className="text-xl font-medium text-white group-hover:text-zinc-300 transition-colors line-clamp-2">
                Trading Economic Events: How Smart Traders Use Forecast vs.
                Actual Data to Predict Market Moves
              </h2>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-zinc-400">June 30th, 2025</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400">7 min read</span>
              </div>
              <p className="text-zinc-400 line-clamp-3 text-sm">
                Learn why market reactions — not just the data — drive price
                action. Discover how to trade economic news like a pro with
                MRKT's insights and real-time tools.
              </p>
            </div>
          </Link>

          {/* Bloomberg Post */}
          <Link href="/blog/bloomberg" className="group block bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors">
            <div className="aspect-[16/9] relative w-full overflow-hidden">
              <Image
                src="/bloomberg-alternative-blog.png"
                alt="Bloomberg Alternative MRKT"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-6 space-y-3">
              <h2 className="text-xl font-medium text-white group-hover:text-zinc-300 transition-colors line-clamp-2">
                MRKT: The Best Bloomberg Terminal Alternative for Traders in
                2025
              </h2>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-zinc-400">June 30th, 2025</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400">6 min read</span>
              </div>
              <p className="text-zinc-400 line-clamp-3 text-sm">
                Discover why MRKT is becoming the top choice for traders who
                need fast, AI-powered market intelligence — without the $30,000
                price tag of legacy platforms.
              </p>
            </div>
          </Link>

          {/* AI in Financial Markets Post */}
          <Link
            href="/blog/how-ai-is-revolutionizing-financial-markets-in-2025"
            className="group block bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors"
          >
            <div className="aspect-[16/9] relative w-full overflow-hidden">
              <Image
                src="/ai_in_markets.png"
                alt="AI in Financial Markets"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-6 space-y-3">
              <h2 className="text-xl font-medium text-white group-hover:text-zinc-300 transition-colors line-clamp-2">
                How AI is Revolutionizing Financial Markets in 2025
              </h2>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-zinc-400">March 17th, 2025</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400">5 min read</span>
              </div>
              <p className="text-zinc-400 line-clamp-3 text-sm">
                Discover how AI is transforming financial markets with
                predictive analytics, real-time processing, and sentiment
                analysis. Learn how MRKT's cutting-edge AI solutions are shaping
                the future of investing.
              </p>
            </div>
          </Link>
      </div>
    </div>
  );
}
