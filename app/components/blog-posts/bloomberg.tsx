"use client";

import Footer from "@/components/Footer";

export const BloombergPost = () => {
  const features = [
    {
      title: "Live Sentiment Dashboard",
      image: "/Dashboard.png",
      description:
        "Instantly understand whether the market is in risk-on or risk-off mode with real-time overlays on currencies, equities, commodities, and bonds.",
    },
    {
      title: "Central Bank Layer",
      image: "/centralbank.png",
      description:
        "From the Fed to the ECB to the BoJ, MRKT provides real-time interpretation of speeches, policy shifts, and tone. No more second-guessing what “data dependent” actually means.",
    },
    {
      title: "Economic Event Breakdown",
      image: "/economicevent.png",
      description:
        "Get pre- and post-data release analysis powered by MRKT AI. Know the market’s expectation, deviation impact, and where the next opportunity lies — before everyone else.",
    },
    {
      title: "Market Headlines with AI Impact Scoring",
      image: "/marketheadline.png",
      description:
        "Not all news is created equal. MRKT instantly tells you which headlines move the market and why. No noise, just signal.",
    },
    {
      title: "Technical & Macro Bias by Asset",
      image: "/asset-analysis.gif",
      description:
        "Every major forex pair and equity index comes with intraday directional bias based on a blend of sentiment, positioning, and macro data.",
    },
  ];

  const handleShare = (platform: string) => {
    const text = encodeURIComponent(
      "MRKT: The Best Bloomberg Terminal Alternative for Traders in 2025"
    );
    const url = encodeURIComponent(
      "https://www.mrktedge.ai/blog/mrkt-bloomberg-alternative"
    );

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
        <h1 className="text-4xl font-normal mb-2 text-white">
          MRKT: The Best Bloomberg Terminal Alternative for Traders in 2025
        </h1>
        <p className="mt-6">
          In the realm of financial data platforms, the Bloomberg Terminal has
          long been the gold standard. However, its steep annual cost renders it
          inaccessible to many individual investors and smaller firms.
        </p>
        <p className="mt-4">
          Enter MRKT, an AI-powered market research platform that’s rapidly
          gaining traction as a cost-effective alternative. By leveraging
          artificial intelligence, MRKT aims to democratize access to real-time
          market data and insights, challenging the dominance of traditional
          platforms like Bloomberg.
        </p>
        <img
          src="/dashboard.png"
          alt="MRKT platform overview"
          className="w-full h-auto rounded-xl transition-transform duration-300 mt-6"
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

        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          Built for Speed. Powered by Intelligence.
        </h2>
        <p className="mb-4">
          MRKT is designed from the ground up for one mission: to help traders
          make faster, smarter decisions in real time.
        </p>
        <p className="mb-4">
          At its core is MRKT AI, an engine that ingests live market headlines,
          economic data, central bank commentary, and geopolitical events — and
          instantly translates them into actionable insights.
        </p>
        <p className="mb-4">
          Whether you’re reacting to a surprise jobs report or dissecting
          Powell’s latest speech, MRKT breaks it all down: sentiment shifts,
          asset impact, and key takeaways. In plain English, instantly.
        </p>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          What You Get with MRKT
        </h2>
        <p className="mb-6">
          MRKT isn’t just a headline scraper or economic calendar. It’s a
          complete market command center. Here’s what sets it apart:
        </p>
        <div className="space-y-12">
          {features.map((feature) => (
            <div key={feature.title}>
              <h3 className="text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <img
                src={feature.image}
                alt={feature.title}
                className="w-full rounded-lg mb-2 border mt-4 mb-6 border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              />
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-6">
          {" "}
          MRKT isn’t just a headline sAll of this lives in a sleek,
          lightning-fast interface you can access anywhere — no downloads, no
          terminals, no learning curve.
        </p>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          Why Traders Are Ditching Legacy Tools for MRKT
        </h2>
        <p className="mb-4">
          Traders today don’t need bulky, overpriced terminals from the 1990s.
          They need
          <strong> real-time clarity</strong>,{" "}
          <strong> actionable signals</strong>, and
          <strong> AI-enhanced speed</strong> — not a wall of flashing green and
          red.
        </p>
        <ul className="list-disc list-inside space-y-2 mb-8">
          <li>
            <strong>Affordability:</strong> Institutional-grade intelligence
            without the institutional price tag.
          </li>
          <li>
            <strong>Execution-Ready Insights:</strong> Market impact and asset
            response you can trust.
          </li>
          <li>
            <strong>Global Market Coverage:</strong> From US CPI to BoJ policy,
            MRKT has you covered.
          </li>
          <li>
            <strong>Built for Humans:</strong> No jargon, just clear takeaways.
          </li>
        </ul>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          Traders Are Talking
        </h2>
        <blockquote className="italic text-zinc-400 border-l-4 border-zinc-700 pl-4 mb-4">
          “MRKT is by far the most useful tool I’ve come across for real-time
          trading. The AI headline breakdowns alone are worth it — no more
          missing key moves.”
          <br />— <strong>Shiv, Trader</strong>
        </blockquote>
        <blockquote className="italic text-zinc-400 border-l-4 border-zinc-700 pl-4 mb-8">
          “For just $49.99 per month, MRKT offers a professional-grade toolkit
          that makes market analysis faster, smarter, and more accessible.”
          <br />— <strong>Sebastian, Trader</strong>
        </blockquote>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          The Future of Market Intelligence
        </h2>
        <p className="mb-4">
          The Bloomberg Terminal was built for the financial elite. MRKT was
          built for everyone serious about the markets with today’s technology.
        </p>
        <p className="mb-4">
          It combines AI, institutional-grade data, and modern UX to create a
          product that doesn’t just inform, it empowers. No more $30k fees, no
          more guessing.
        </p>
        <p className="mb-6 font-semibold">
          Ready to upgrade your market intelligence? Join thousands of traders
          already using MRKT to stay one step ahead — every day, every event,
          every move.
        </p>
        <a
          href="https://mrktedge.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-6 px-6 py-3 bg-white text-black font-semibold rounded hover:bg-zinc-200 transition"
        >
          Start your MRKT journey now
        </a>
      </section>

      {/* Social Sharing */}
      <div className="mt-12 border-t border-zinc-800 pt-8">
        <h3 className="text-xl font-medium text-white mb-4">
          Share this article
        </h3>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => handleShare("twitter")}
            className="flex items-center gap-2 px-6 py-3 bg-zinc-900 hover:bg-zinc-800 rounded-lg text-zinc-300 transition-all duration-200 hover:scale-105 hover:text-white border border-zinc-800 hover:border-zinc-700"
          >
            Twitter
          </button>
          <button
            onClick={() => handleShare("linkedin")}
            className="flex items-center gap-2 px-6 py-3 bg-zinc-900 hover:bg-zinc-800 rounded-lg text-zinc-300 transition-all duration-200 hover:scale-105 hover:text-white border border-zinc-800 hover:border-zinc-700"
          >
            LinkedIn
          </button>
          <button
            onClick={() => handleShare("facebook")}
            className="flex items-center gap-2 px-6 py-3 bg-zinc-900 hover:bg-zinc-800 rounded-lg text-zinc-300 transition-all duration-200 hover:scale-105 hover:text-white border border-zinc-800 hover:border-zinc-700"
          >
            Facebook
          </button>
        </div>
      </div>

      {/* Author */}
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

export default BloombergPost;
