"use client";

import Image from "next/image";
import Footer from "@/components/Footer";

const blogTitle =
  "How to Use Sentiment Analysis in Stock, Forex, and Crypto Trading";
const blogUrl = "https://www.mrktedge.ai/blog/sentiment-analysis-trading";

export const SentimentAnalysisPost = () => {
  const handleShare = (platform: string) => {
    const text = encodeURIComponent(blogTitle);
    const url = encodeURIComponent(blogUrl);

    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    };

    window.open(shareUrls[platform as keyof typeof shareUrls], "_blank");
  };

  return (
    <main className="text-zinc-300 px-6 max-w-5xl mx-auto">
      <section className="py-12">
        <h1 className="text-4xl font-normal mb-2 text-white mb-6">
          {blogTitle}
        </h1>
        <Image
          src="/sentimentanalysis.png"
          alt="Risk Sentiment"
          width={1200}
          height={600}
          className="w-full h-auto rounded-xl transition-transform duration-300"
          style={{
            boxShadow: `
              0 0 10px rgba(128, 0, 255, 0.5),
              0 0 20px rgba(128, 0, 255, 0.3),
              0 0 40px rgba(128, 0, 255, 0.2)
            `,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLImageElement).style.transform =
              "scale(1.02)";
            (e.currentTarget as HTMLImageElement).style.boxShadow = `
              0 0 10px rgba(180, 0, 255, 0.6),
              0 0 20px rgba(180, 0, 255, 0.4),
              0 0 40px rgba(180, 0, 255, 0.3)
            `;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
            (e.currentTarget as HTMLImageElement).style.boxShadow = `
              0 0 10px rgba(128, 0, 255, 0.5),
              0 0 20px rgba(128, 0, 255, 0.3),
              0 0 40px rgba(128, 0, 255, 0.2)
            `;
          }}
        />
        <p className="mb-4 mt-6">
          Markets are moved by more than fundamentals — they’re driven by
          emotion, expectation, and herd behavior. Sentiment analysis helps
          traders decode the collective mood of the market and get ahead of
          price shifts before they fully play out.
        </p>
        <p className="mb-4">
          Whether you’re trading stocks or currencies, understanding market
          sentiment can help you anticipate volatility, avoid false moves, and
          enter high-probability setups with confidence.
        </p>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          What is Sentiment Analysis in Trading, Why Does it Matter?
        </h2>
        <p className="mb-4">
          Sentiment analysis is the process of measuring the market’s emotional
          tone — are traders feeling optimistic and taking risk (bullish), or
          are they cautious and seeking safety (bearish)?
        </p>
        <p className="mb-4">
          In both forex and stock markets, sentiment can shift rapidly based on:
        </p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>Economic data (e.g., CPI, NFP)</li>
          <li>Central bank decisions</li>
          <li>Earnings reports</li>
          <li>Geopolitical events and headlines</li>
        </ul>
        <p className="mb-4">
          Often, these emotional shifts drive volatility before fundamentals
          even change. Traders who can spot fear, greed, and crowd psychology in
          real time gain an edge — positioning themselves ahead of retail flows
          and lagging indicators.
        </p>
        <img
          src="/emotionalshift.png"
          alt="MRKT platform overview"
          className="w-full h-auto rounded-xl transition-transform duration-300"
          style={{
            boxShadow: `
              0 0 10px rgba(255, 255, 255, 0.5),
              0 0 20px rgba(255, 255, 255, 0.29),
              0 0 40px rgba(255, 255, 255, 0.2)
            `,
          }}
        />
        <p className="mb-4 mt-6">
          Markets aren’t rational machines — they’re reactive ecosystems. A
          single headline can trigger aggressive buying or selling not because
          of valuation, but because of how it feels. That’s where sentiment
          analysis separates informed traders from the herd.
        </p>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          What Are Key Sources of Sentiment Data?
        </h2>
        <img
          src="/sentimentdatasource.png"
          alt="sentiment data source"
          className="w-full h-auto rounded-xl transition-transform duration-300"
          style={{
            boxShadow: `
              0 0 10px rgba(255, 255, 255, 0.5),
              0 0 20px rgba(255, 255, 255, 0.29),
              0 0 40px rgba(255, 255, 255, 0.2)
            `,
          }}
        />
        <ul className="list-disc list-inside space-y-2 mb-4 mt-6">
          <li>
            <strong>Economic News and Headlines:</strong> Major events like CPI
            releases, jobs data, and central bank announcements trigger fast
            shifts in sentiment. Traders gauge whether data surprises positively
            or negatively, and adjust positioning accordingly.
          </li>
          <li>
            <strong>Price Action and Volume Spikes:</strong> Sudden moves —
            especially those accompanied by high volume — often signal emotional
            reactions. Think panic selling, FOMO buying, or stop-hunt spikes.
          </li>
          <li>
            <strong>Commitment of Traders (COT) Reports:</strong> In futures
            (especially forex), COT reveals how institutional money is
            positioned — a weekly snapshot of crowd sentiment.
          </li>
          <li>
            <strong>Social Media and Sentiment Tools:</strong> Platforms like
            MRKTedge.ai track Twitter, Reddit, and news wires for
            bullish/bearish trends — keeping traders ahead of the mood shifts.
          </li>
        </ul>
        <p className="mb-4">
          When used together, these sources offer a 360-degree view of what’s
          really driving market behavior.
        </p>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          How Sentiment Analysis Impacts Forex Trading vs. Stock Trading
        </h2>
        <img
          src="/sentimentanalysisimpact.png"
          alt="MRKT platform overview"
          className="w-full h-auto rounded-xl transition-transform duration-300"
          style={{
            boxShadow: `
              0 0 10px rgba(255, 255, 255, 0.5),
              0 0 20px rgba(255, 255, 255, 0.29),
              0 0 40px rgba(255, 255, 255, 0.2)
            `,
          }}
        />
        <h3 className="text-xl font-semibold text-white mt-6 mb-2">
          Forex Trading:
        </h3>
        <p className="mb-4">
          Sentiment in currency markets is tightly tied to macroeconomic themes.
        </p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>Risk-on environments: AUD, NZD, CAD typically gain.</li>
          <li>
            Risk-off environments: USD, JPY, CHF see inflows as safe-havens.
          </li>
        </ul>
        <p className="mb-4">
          A dovish Fed might trigger USD weakness, while rising inflation could
          lift the dollar and hurt high-yielding currencies. Being
          sentiment-aware lets you lean into these shifts before they’re fully
          priced in.
        </p>
        <h3 className="text-xl font-semibold text-white mt-6 mb-2">
          Stock Trading:
        </h3>
        <p className="mb-4">In equities, sentiment swings more around:</p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>Earnings season</li>
          <li>Rate expectations</li>
          <li>Sector rotation</li>
        </ul>
        <p className="mb-4">
          A strong tech earnings report may trigger a broad risk-on rally — even
          if macro data is mixed. Conversely, hawkish Fed language can crush
          growth stocks regardless of fundamentals.
        </p>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          How to Apply Sentiment Analysis in Your Trades
        </h2>
        <img
          src="/sentimentanalysisapply.png"
          alt="MRKT platform overview"
          className="w-full h-auto rounded-xl transition-transform duration-300"
          style={{
            boxShadow: `
              0 0 10px rgba(255, 255, 255, 0.5),
              0 0 20px rgba(255, 255, 255, 0.29),
              0 0 40px rgba(255, 255, 255, 0.2)
            `,
          }}
        />
        <ul className="list-disc list-inside space-y-2 mb-4 mt-6">
          <li>
            <strong>Pair Sentiment with Technical Analysis:</strong> A bullish
            breakout has higher conviction when sentiment is also risk-on.
          </li>
          <li>
            <strong>Watch for Sentiment Extremes:</strong> When everyone is
            bullish/bearish, it may be crowded. Great time for contrarian plays.
          </li>
          <li>
            <strong>Use Real-Time Tools:</strong> Platforms like MRKTedge.ai
            help you trade based on fresh market emotion, not lagging
            indicators.
          </li>
          <li>
            <strong>Track Cross-Asset Confirmation:</strong> Validate sentiment
            by watching if gold, bonds, or JPY move in sync with it.
          </li>
        </ul>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          Key Takeaways: Mastering Market Mood for Smarter Trades
        </h2>
        <img
          src="/marketmood.png"
          alt="MRKT platform overview"
          className="w-full h-auto rounded-xl transition-transform duration-300"
          style={{
            boxShadow: `
              0 0 10px rgba(255, 255, 255, 0.5),
              0 0 20px rgba(255, 255, 255, 0.29),
              0 0 40px rgba(255, 255, 255, 0.2)
            `,
          }}
        />
        <ul className="list-disc list-inside space-y-2 mb-4 mt-6">
          <li>
            Sentiment moves first — before technicals or fundamentals catch up.
          </li>
          <li>
            Use a mix of news, price action, COT reports, and tools to stay
            ahead.
          </li>
          <li>Track risk-on/risk-off flows to spot capital rotation early.</li>
          <li>
            Combine sentiment with technicals for cleaner entries and exits.
          </li>
          <li>Watch for extremes — these often lead to sharp reversals.</li>
        </ul>
        <p className="mb-4">
          Sentiment analysis gives you an inside look at what most traders
          ignore — the emotional current behind the move. The best trades don’t
          come from reacting to news — they come from reading the market’s{" "}
          <strong>reaction</strong> to that news.
        </p>
      </section>

      {/* Social Sharing Section */}
      <div className="mt-12 border-t border-zinc-800 pt-8">
        <h3 className="text-xl font-medium text-white mb-4">
          Share this article
        </h3>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => handleShare("twitter")}
            className="flex items-center gap-2 px-6 py-3 bg-zinc-900 hover:bg-zinc-800 rounded-lg text-zinc-300 transition-all duration-200 hover:scale-105 hover:text-white border border-zinc-800 hover:border-zinc-700"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Twitter
          </button>
          <button
            onClick={() => handleShare("linkedin")}
            className="flex items-center gap-2 px-6 py-3 bg-zinc-900 hover:bg-zinc-800 rounded-lg text-zinc-300 transition-all duration-200 hover:scale-105 hover:text-white border border-zinc-800 hover:border-zinc-700"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </button>
          <button
            onClick={() => handleShare("facebook")}
            className="flex items-center gap-2 px-6 py-3 bg-zinc-900 hover:bg-zinc-800 rounded-lg text-zinc-300 transition-all duration-200 hover:scale-105 hover:text-white border border-zinc-800 hover:border-zinc-700"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                clipRule="evenodd"
              />
            </svg>
            Facebook
          </button>
        </div>
      </div>

      {/* Author Section */}
      <div className="mt-12 border-t border-zinc-800 pt-8">
        <div className="flex items-center gap-4">
          <div>
            <h3 className="text-lg font-medium text-white">
              Written by MRKT Research Team
            </h3>
            <p className="text-zinc-400">
              Follow us on{" "}
              <a
                href="https://twitter.com/MRKT_AI"
                className="text-blue-400 hover:text-blue-300"
              >
                Twitter
              </a>{" "}
              and{" "}
              <a
                href="https://instagram.com/mrkt_ai"
                className="text-blue-400 hover:text-blue-300"
              >
                Instagram
              </a>{" "}
              for more market insights.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};
