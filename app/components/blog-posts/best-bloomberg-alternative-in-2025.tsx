"use client";

import Image from "next/image";
import Footer from "@/components/Footer";

const blogTitle =
  "Best Bloomberg Alternative in 2025: Why Traders Are Choosing MRKT";
const blogDescription =
  "Discover why MRKT is becoming the preferred choice over Bloomberg Terminal for traders in 2025. Learn about our AI-powered market research platform that offers institutional-grade intelligence at a fraction of the cost.";
const blogUrl =
  "https://www.mrktedge.ai/blog/best-bloomberg-alternative-in-2025";
const previewImage = "https://www.mrktedge.ai/bloomberg_alternative.png";

export const BloombergAlternativePost = () => {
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
    <>
      <div className="space-y-8 text-zinc-300">
        <h1 className="text-4xl font-normal mb-2 text-white">{blogTitle}</h1>
        <p className="text-sm text-zinc-500 text-left">March 18th, 2025</p>

        {/* <div className="relative w-full aspect-[16/9] mb-8">
          <Image
            src="/bloomberg_alternative.png"
            alt="MRKT vs Bloomberg Terminal"
            fill
            className="object-contain bg-zinc-900 rounded-lg"
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div> */}

        <p className="leading-relaxed">
          In the realm of financial data platforms, the Bloomberg Terminal has
          long been the gold standard. However, its steep annual cost renders it
          inaccessible to many individual investors and smaller firms. Enter
          MRKT, an AI-powered market research platform that's rapidly gaining
          traction as a cost-effective alternative. By leveraging artificial
          intelligence, MRKT aims to democratize access to real-time market data
          and insights, challenging the dominance of traditional platforms like
          Bloomberg.
        </p>

        <hr className="border-zinc-800" />

        <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
          Built for Speed. Powered by Intelligence.
        </h2>

        <p className="text-zinc-300">
          MRKT is designed from the ground up for one mission: to help traders
          make faster, smarter decisions in real time. At its core is MRKT AI,
          an engine that ingests live market headlines, economic data, central
          bank commentary, and geopolitical events — and instantly translates
          them into actionable insights. What once required a full team of
          analysts and hours of interpretation now takes seconds.
        </p>

        <p className="text-zinc-300">
          Whether you're reacting to a surprise jobs report or dissecting
          Powell's latest speech, MRKT breaks it all down: sentiment shifts,
          asset impact, and key takeaways. In plain English, instantly.
        </p>

        <hr className="border-zinc-800" />

        <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
          What You Get with MRKT
        </h2>

        <p className="text-zinc-300">
          MRKT isn't just a headline scraper or economic calendar. It's a
          complete market command center. Here's what sets it apart:
        </p>

        <ul className="text-zinc-300 list-disc pl-6 space-y-2">
          <li>
            <strong>Live Sentiment Dashboard:</strong> Instantly understand
            whether the market is in risk-on or risk-off mode with real-time
            overlays on currencies, equities, commodities, and bonds.
          </li>
          <li>
            <strong>Central Bank Layer:</strong> From the Fed to the ECB to the
            BoJ, MRKT provides real-time interpretation of speeches, policy
            shifts, and tone. No more second-guessing what "data dependent"
            actually means.
          </li>
          <li>
            <strong>Economic Event Breakdown:</strong> Get pre- and post-data
            release analysis powered by MRKT AI. Know the market's expectation,
            deviation impact, and where the next opportunity lies — before
            everyone else.
          </li>
          <li>
            <strong>Market Headlines with AI Impact Analysis:</strong> Not all
            news impacts the markets equal. MRKT instantly tells you which
            headlines move the market and why. No noise, just signal.
          </li>
          <li>
            <strong>Technical & Macro Bias by Asset:</strong> Every major forex
            pair and equity index comes with intraday directional bias based on
            a blend of sentiment, positioning, and macro data.
          </li>
        </ul>

        <figure className="my-12">
          <div className="relative w-full aspect-[16/9] md:h-[600px] md:aspect-auto">
            <Image
              src="/dashboard_overview.png"
              alt="MRKT's Comprehensive Dashboard"
              fill
              className="object-contain"
              sizes="100vw"
              priority
              quality={100}
            />
          </div>
          <figcaption className="mt-6 text-sm text-zinc-500 text-center">
            MRKT's all-in-one dashboard showing real-time market data, sentiment
            analysis, and AI-powered insights
          </figcaption>
        </figure>

        <hr className="border-zinc-800" />

        <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
          Why Traders Are Ditching Legacy Tools for MRKT
        </h2>

        <p className="text-zinc-300">
          Traders today don't need bulky, overpriced terminals from the 1990s.
          They need real-time clarity, actionable signals, and AI-enhanced speed
          — not a wall of flashing green and red.
        </p>

        <ul className="text-zinc-300 list-disc pl-6 space-y-2">
          <li>
            <strong>Affordability:</strong> MRKT removes the financial
            gatekeeping of legacy platforms, offering institutional-grade
            intelligence without the institutional price tag.
          </li>
          <li>
            <strong>Execution-Ready Insights:</strong> MRKT's AI doesn't just
            summarize — it tells you the market impact and likely asset
            response, so you can react with conviction.
          </li>
          <li>
            <strong>Global Market Coverage:</strong> From US CPI to Bank of
            Japan tweaks, MRKT gives you a global lens — perfect for currency
            traders, macro strategists, and equity investors alike.
          </li>
          <li>
            <strong>Built for Humans:</strong> MRKT strips out jargon and gives
            you clarity, whether you're trading off a headline or prepping for
            the next data drop.
          </li>
        </ul>

        <figure className="my-12">
          <div className="relative w-full aspect-[16/9] md:h-[500px] md:aspect-auto">
            <Image
              src="/market_coverage.png"
              alt="MRKT's Global Market Coverage"
              fill
              className="object-contain"
              sizes="100vw"
              priority
              quality={100}
            />
          </div>
          <figcaption className="mt-6 text-sm text-zinc-500 text-left">
            MRKT's comprehensive global market coverage showing real-time data
            from major financial centers
          </figcaption>
        </figure>

        <hr className="border-zinc-800" />

        <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
          Traders Are Talking
        </h2>

        <div className="space-y-6">
          <blockquote className="border-l-4 border-zinc-700 pl-4 italic">
            "MRKT is by far the most useful tool I've come across for real-time
            trading. The AI headline breakdowns alone are worth it — no more
            missing key moves."
            <footer className="mt-2 text-sm text-zinc-400">
              — Shiv, Trader
            </footer>
          </blockquote>

          <blockquote className="border-l-4 border-zinc-700 pl-4 italic">
            "For just $49.99 per month, MRKT offers a professional-grade toolkit
            that makes market analysis faster, smarter, and more accessible"
            <footer className="mt-2 text-sm text-zinc-400">
              — Sebastian, Trader
            </footer>
          </blockquote>
        </div>

        <hr className="border-zinc-800" />

        <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
          The Future of Market Intelligence
        </h2>

        <p className="text-zinc-300">
          The Bloomberg Terminal was built for the financial elite. MRKT was
          built for everyone serious about the markets and built with the
          technology of today. It combines AI, institutional-grade data, and
          modern UX to create a product that doesn't just inform, it empowers.
          No more guessing, no more delays, no more $30k fees.
        </p>

        <p className="text-zinc-300">
          If you're still relying on outdated tools, you're already behind. It's
          time to trade with an edge. It's time to use MRKT.
        </p>

        <div className="mt-12 p-6 bg-zinc-900 rounded-lg border border-zinc-800">
          <h3 className="text-xl font-medium text-white mb-4">
            Ready to upgrade your market intelligence?
          </h3>
          <p className="text-zinc-300">
            Join thousands of traders already using MRKT to stay one step ahead
            — every day, every event, every move.
          </p>
        </div>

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
      </div>
    </>
  );
};
