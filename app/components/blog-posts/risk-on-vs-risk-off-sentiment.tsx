"use client";

import Image from "next/image";
import Footer from "@/components/Footer";

const blogTitle = "What is Risk-On vs. Risk-Off Sentiment? A Guide for Traders";
const blogUrl = "https://www.mrktedge.ai/blog/risk-on-vs-risk-off-sentiment";

export const RiskSentimentGuidePost = () => {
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
          What is Risk-On vs. Risk-Off Sentiment? A Guide for Traders
        </h1>
        <Image
          src="/whatisriskonoff.png"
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
          Understanding market sentiment isn’t just about emotions — it’s about
          flow. The risk-on vs. risk-off dynamic is one of the most powerful
          forces behind capital rotation across forex, equities, bonds,
          commodities, and even crypto.
        </p>
        <p className="mb-4">
          Mastering this concept helps traders align with the broader market
          mood, improve timing, and avoid getting caught on the wrong side of
          global capital shifts.
        </p>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          What Does “Risk-On” and “Risk-Off” Mean in Trading?
        </h2>
        <img
          src="/riskonoff.png"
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
          These terms describe the market’s collective appetite for risk at any
          given time.
        </p>
        <h3 className="text-xl font-semibold text-white mt-6 mb-2">Risk-On</h3>
        <p className="mb-4">
          When investors are confident, they’re willing to take risk. Money
          flows into:
        </p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>Equities (especially tech, growth, and emerging markets)</li>
          <li>High-yielding currencies like AUD, NZD, and CAD</li>
          <li>Commodities like oil and copper</li>
          <li>Crypto assets like Bitcoin and altcoins</li>
        </ul>
        <p className="mb-4">
          Meanwhile, safe-havens — such as the U.S. dollar, Japanese yen, or
          government bonds — often weaken or underperform.
        </p>
        <h3 className="text-xl font-semibold text-white mt-6 mb-2">Risk-Off</h3>
        <p className="mb-4">
          When fear, uncertainty, or global tension creeps in, investors reduce
          risk exposure. Capital flows into:
        </p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>Defensive stocks and sectors (healthcare, utilities)</li>
          <li>USD, JPY, CHF as safe-haven currencies</li>
          <li>Gold, U.S. Treasuries, and low-volatility assets</li>
        </ul>
        <p className="mb-4">
          These rotations are triggered by macroeconomic data, policy shifts, or
          geopolitical shocks, and they can flip sentiment across markets in
          minutes.
        </p>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          Why Risk Sentiment Matters for Traders
        </h2>
        <p className="mb-4">
          Markets aren’t just moved by fundamentals — they’re moved by flows.
        </p>
        <p className="mb-4">
          When institutional capital rotates out of high-risk assets and into
          safe havens, it sets off chain reactions that influence everything
          from stock sectors to currency strength.
        </p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>Why a move is happening (not just what’s moving)</li>
          <li>Which assets are most likely to benefit or suffer</li>
          <li>When to enter or exit based on broader positioning</li>
        </ul>
        <p className="mb-4">
          In short, it gives your trades context and timing — two keys to
          consistency.
        </p>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          Key Assets That Signal Risk-On vs. Risk-Off
        </h2>
        <p className="mb-4">
          You can monitor sentiment by watching how core assets behave:
        </p>
        <div className="overflow-x-auto border border-zinc-700 rounded-lg mb-8">
          <table className="min-w-full text-sm text-left text-zinc-300">
            <thead className="bg-zinc-900 text-white">
              <tr>
                <th className="px-4 py-2 border border-zinc-700">
                  Asset Class
                </th>
                <th className="px-4 py-2 border border-zinc-700">
                  Risk-On Behavior
                </th>
                <th className="px-4 py-2 border border-zinc-700">
                  Risk-Off Behavior
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-zinc-800">
                <td className="px-4 py-2 border border-zinc-700 font-semibold">
                  Equities
                </td>
                <td className="px-4 py-2 border border-zinc-700">
                  Growth & tech stocks rally
                </td>
                <td className="px-4 py-2 border border-zinc-700">
                  Defensive sectors outperform
                </td>
              </tr>
              <tr className="hover:bg-zinc-800">
                <td className="px-4 py-2 border border-zinc-700 font-semibold">
                  Forex
                </td>
                <td className="px-4 py-2 border border-zinc-700">
                  AUD, NZD, CAD strengthen
                </td>
                <td className="px-4 py-2 border border-zinc-700">
                  USD, JPY, CHF gain as safe-havens
                </td>
              </tr>
              <tr className="hover:bg-zinc-800">
                <td className="px-4 py-2 border border-zinc-700 font-semibold">
                  Bonds
                </td>
                <td className="px-4 py-2 border border-zinc-700">
                  Yields rise (bond sell-off)
                </td>
                <td className="px-4 py-2 border border-zinc-700">
                  Yields fall (flight to safety)
                </td>
              </tr>
              <tr className="hover:bg-zinc-800">
                <td className="px-4 py-2 border border-zinc-700 font-semibold">
                  Commodities
                </td>
                <td className="px-4 py-2 border border-zinc-700">
                  Oil and copper rise
                </td>
                <td className="px-4 py-2 border border-zinc-700">
                  Gold strengthens
                </td>
              </tr>
              <tr className="hover:bg-zinc-800">
                <td className="px-4 py-2 border border-zinc-700 font-semibold">
                  Crypto
                </td>
                <td className="px-4 py-2 border border-zinc-700">
                  Bitcoin & altcoins rally
                </td>
                <td className="px-4 py-2 border border-zinc-700">
                  Declines as risk appetite drops
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          What Triggers Risk-On and Risk-Off Sentiment?
        </h2>
        <ul className="list-disc list-inside space-y-2 mb-4">
          <li>Inflation surprises (CPI, PPI)</li>
          <li>Central bank speeches (e.g., Fed, ECB, BoJ)</li>
          <li>Interest rate changes or central bank guidance</li>
          <li>Geopolitical shocks (wars, sanctions, elections)</li>
          <li>Major economic data releases (GDP, NFP, PMI)</li>
          <li>Headline risks or black swan events</li>
        </ul>
        <p className="mb-4">
          And it’s not just the event — it’s the market’s{" "}
          <strong>interpretation.</strong> For example, a weak jobs report might
          spark a <strong>risk-on rally</strong> if traders believe it increases
          the chance of rate cuts.
        </p>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          How to Trade Using Risk Sentiment
        </h2>
        <img
          src="/Dashboard.png"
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
          Here’s how to build risk-on/risk-off analysis into your daily trading
          process:
        </p>
        <ol className="list-decimal list-inside space-y-8 mb-4">
          <li>
            <strong>Start Your Day With a Sentiment Check:</strong> Use
            platforms like{" "}
            <a
              href="https://www.mrktedge.ai"
              className="text-blue-400 hover:text-blue-300"
            >
              MRKTedge.ai
            </a>{" "}
            to gauge the current tone across headlines, major assets, and price
            flows. Is the market leaning risk-on or risk-off?
          </li>
          <li>
            <strong>Align Your Asset Selection to Sentiment:</strong> If markets
            are in risk-on mode, prioritize high-beta assets like tech stocks,
            AUD/JPY, or crypto. If risk-off dominates, shift to USD/JPY, gold,
            or inverse equity plays.
          </li>
          <li>
            <strong>Use Sentiment to Time Entries:</strong> Even if the chart
            shows a great setup, entering a long in a risk-off market reduces
            your edge. Let sentiment confirm direction.
          </li>
          <li>
            <strong>Watch for Sentiment Reversals:</strong> Sentiment flips —
            especially around macro events — often lead to powerful breakouts or
            reversals. Watch assets like <strong>gold, VIX,</strong> and{" "}
            <strong>USD/JPY</strong> for early warning signals.
          </li>
        </ol>
        <hr className="border-zinc-800 my-8" />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-4">
          Final Thoughts: Master the Risk Cycle
        </h2>
        <p className="mb-4">
          Trading with risk sentiment is about more than just being informed —
          it’s about moving in sync with global capital. When you understand the
          risk cycle, you stop chasing trades and start flowing with market
          momentum. You see the broader context and align your positioning with
          institutional behavior.
        </p>
        <p className="mb-4">
          Want to track sentiment in real time — across headlines, currencies,
          commodities, and equities? Try{" "}
          <a
            href="https://www.mrktedge.ai"
            className="text-blue-400 hover:text-blue-300"
          >
            MRKTedge.ai
          </a>{" "}
          — your dashboard for real-time risk-on/risk-off clarity.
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
