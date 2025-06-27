"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Flame,
  TrendingUp,
  X,
  ChevronUp,
  ChevronDown,
  Brain,
} from "lucide-react";

interface Asset {
  asset: string;
  impact: "bullish" | "bearish" | "neutral";
}

interface HeadlineAnalysis {
  summary: string;
  assets: Asset[];
}

interface MockHeadline {
  id: string;
  title: string;
  time: string;
  relativeTime: string;
  reactionCount: number;
  isHot: boolean;
  analysis?: HeadlineAnalysis;
}

const mockHeadlines: MockHeadline[] = [
  {
    id: "1",
    title: "POWELL: WATCHING LABOR MARKET VERY CLOSELY",
    time: "11:38 AM",
    relativeTime: "Just now",
    reactionCount: 5,
    isHot: true,
    analysis: {
      summary:
        "Powell's emphasis on closely monitoring the labor market signals heightened Fed attention to employment data amid cooling inflation. This suggests potential for rate cuts if weakness emerges, supporting risk assets while keeping bonds under pressure. Markets interpret this as a balanced approach prioritizing full employment alongside price stability.",
      assets: [
        { asset: "US Stocks", impact: "bullish" },
        { asset: "USD", impact: "neutral" },
        { asset: "US Bonds", impact: "bearish" },
        { asset: "Gold", impact: "neutral" },
      ],
    },
  },
  {
    id: "2",
    title: "POWELL: INFLATION IN A PRETTY GOOD PLACE",
    time: "11:38 AM",
    relativeTime: "Just now",
    reactionCount: 4,
    isHot: true,
    analysis: {
      summary:
        "Powell's assessment that inflation is 'in a pretty good place' signals confidence in the Fed's progress toward its 2% target. This dovish tone suggests supports markets pricing in future rate cut expectations for later this year.",
      assets: [
        { asset: "US Stocks", impact: "bullish" },
        { asset: "USD", impact: "bearish" },
        { asset: "US Bonds", impact: "bullish" },
        { asset: "Gold", impact: "bullish" },
      ],
    },
  },
  // {
  //   id: "3",
  //   title: "POWELL: ECONOMY GROWING",
  //   time: "11:38 AM",
  //   relativeTime: "Just now",
  //   reactionCount: 6,
  //   isHot: true,
  //   analysis: {
  //     summary:
  //       "The headline 'POWELL: ECONOMY GROWING' signals Fed confidence in underlying economic resilience despite recent GDP contraction and tariff-driven uncertainty. This reassures equity markets and supports US stocks, but may delay rate cuts, keeping USD firm and US bonds under pressure. Gold remains neutral amid mixed signals and persistent geopolitical risks.",
  //     assets: [
  //       { asset: "US Stocks", impact: "bullish" },
  //       { asset: "USD", impact: "bullish" },
  //       { asset: "US Bonds", impact: "bearish" },
  //       { asset: "Gold", impact: "neutral" },
  //     ],
  //   },
  // },
];

const AnimatedHeadlines: React.FC = () => {
  const [expandedHeadlines, setExpandedHeadlines] = useState<Set<string>>(
    new Set(["2"]) // Middle headline expanded by default
  );

  const toggleAnalysis = (headlineId: string) => {
    setExpandedHeadlines((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(headlineId)) {
        newSet.delete(headlineId);
      } else {
        newSet.add(headlineId);
      }
      return newSet;
    });
  };

  const getAssetIcon = (impact: string) => {
    if (impact === "bullish") {
      return <ChevronUp className="w-3 h-3" />;
    } else if (impact === "bearish") {
      return <ChevronDown className="w-3 h-3" />;
    }
    return null;
  };

  const getAssetStyles = (impact: string) => {
    if (impact === "bullish") {
      return "bg-green-500/15 border-green-500/30 text-green-400";
    } else if (impact === "bearish") {
      return "bg-red-500/15 border-red-500/30 text-red-400";
    }
    return "bg-gray-500/15 border-gray-500/30 text-gray-400";
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: -20,
      x: -20,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.32, 0.72, 0, 1],
      },
    },
  };

  return (
    <>
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <motion.div
        className="absolute left-[-15%] sm:left-[-12%] md:left-[-10%] top-[50%] -translate-y-1/2 z-40 w-[50%] sm:w-[45%] md:w-[40%] max-w-[450px] max-h-[65vh] sm:max-h-[75vh] md:max-h-[85vh] overflow-y-auto scrollbar-hide"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
      <div className="text-[0.65rem] sm:text-[0.8rem] md:text-[1rem]">
        <div className="space-y-[0.3em]">
          {mockHeadlines.map((headline, index) => (
            <motion.div
              key={headline.id}
              className={`relative bg-black/90 backdrop-blur-xl rounded-lg border border-gray-800 shadow-2xl ${
                index >= 2 ? "hidden sm:block" : ""
              }`}
              variants={itemVariants}
            >
              {/* Hot indicator bar */}
              {headline.isHot && (
                <div className="absolute -left-3 top-0 bottom-0 w-1 bg-orange-500 rounded-full opacity-80" />
              )}

              <div
                className={`
                  flex flex-col transition-all duration-300 ease-out
                  ${
                    headline.isHot
                      ? "bg-orange-500/15 border border-orange-500/20 rounded-md sm:rounded-lg p-2 sm:p-3 md:p-4"
                      : "p-2 sm:p-3 md:p-4"
                  }
                `}
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {headline.isHot && (
                      <div className="flex items-center gap-[0.2em] px-[0.5em] py-[0.25em] bg-orange-500/25 border border-orange-500/30 rounded-full">
                        <Flame className="w-[0.7em] h-[0.7em] text-orange-400" />
                        <span className="text-[0.65em] font-bold text-orange-300 tracking-wide">
                          HOT
                        </span>
                        <TrendingUp className="w-[0.7em] h-[0.7em] text-red-400" />
                      </div>
                    )}
                    <span
                      className={`text-[0.7em] font-medium ${
                        headline.isHot ? "text-orange-200" : "text-gray-400"
                      }`}
                    >
                      {headline.time}
                      <span
                        className={`mx-1 ${
                          headline.isHot ? "text-orange-400" : "text-gray-600"
                        }`}
                      >
                        -
                      </span>
                      <span
                        className={
                          headline.isHot ? "text-orange-300" : "text-gray-500"
                        }
                      >
                        {headline.relativeTime}
                      </span>
                    </span>
                  </div>

                  <div className="flex items-center gap-[0.5em]">
                    {/* AI Analysis Button */}
                    <button
                      onClick={() => toggleAnalysis(headline.id)}
                      className="p-[0.3em] rounded-md bg-purple-500/10 hover:bg-purple-500/20 transition-colors duration-200"
                    >
                      <Brain className="w-[1.1em] h-[1.1em] text-purple-400" />
                    </button>

                    {/* Reaction Button */}
                    <button className="group px-[0.5em] py-[0.3em] rounded-lg bg-orange-500/10 border border-orange-500/40 text-orange-400 hover:bg-orange-500/15 hover:border-orange-400 transition-all duration-200 flex items-center gap-[0.3em]">
                      <span className="text-[0.9em] filter drop-shadow-lg">
                        🔥
                      </span>
                      <span className="text-[0.65em] font-bold text-orange-300">
                        {headline.reactionCount}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Headline Text - Left Aligned */}
                <p
                  className={`text-[0.75em] sm:text-[0.8em] md:text-[0.85em] leading-tight sm:leading-snug md:leading-relaxed font-medium mt-1 sm:mt-[0.5em] text-left ${
                    headline.isHot ? "text-orange-50" : "text-gray-100"
                  }`}
                >
                  {headline.title}
                </p>

                {/* AI Analysis (Expandable) */}
                {expandedHeadlines.has(headline.id) && headline.analysis && (
                  <div className="mt-2 sm:mt-[0.6em] p-2 sm:p-3 md:p-4 bg-gray-900/50 border border-gray-800 rounded-md sm:rounded-lg">
                    <div className="flex items-center justify-between mb-[0.5em]">
                      <div className="flex items-center gap-[0.5em]">
                        <Brain className="w-[1em] h-[1em] text-purple-400" />
                        <span className="text-[0.75em] font-semibold text-white">
                          MRKT AI Analysis
                        </span>
                      </div>
                      <button
                        onClick={() => toggleAnalysis(headline.id)}
                        className="p-1 rounded hover:bg-gray-800 transition-colors"
                      >
                        <X className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>

                    <p className="text-[0.65em] sm:text-[0.7em] text-gray-300 leading-tight sm:leading-snug mb-2 sm:mb-[0.5em] text-left">
                      {headline.analysis.summary}
                    </p>

                    <div className="flex flex-wrap gap-[0.4em]">
                      {headline.analysis.assets.map((asset, index) => (
                        <div
                          key={index}
                          className={`
                            inline-flex items-center gap-[0.3em] px-[0.6em] py-[0.3em] rounded-full
                            border text-[0.65em] font-semibold
                            ${getAssetStyles(asset.impact)}
                          `}
                        >
                          {getAssetIcon(asset.impact)}
                          {asset.asset}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
    </>
  );
};

export default AnimatedHeadlines;
