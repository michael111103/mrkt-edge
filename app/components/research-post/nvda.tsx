"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Particles from "@/components/magicui/particles";
import { BorderBeam } from "@/components/magicui/border-beam";
import { useState } from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  Sparkles,
  LineChart,
  Newspaper,
  TrendingUp,
  BarChart,
  Lightbulb,
} from "lucide-react";

export const NvdaCardsSection = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [countKey, setCountKey] = useState(0);

  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: false,
    threshold: 0.5,
    onChange: (_inView, entry) => {
      if (entry?.isIntersecting && countKey !== entry.time) {
        setCountKey(entry.time);
      }
    },
  });

  const nvdaCards = [
    {
      title: "Current Sentiment",
      description: "82% of retail traders are bullish on $NVDA.",
      tag: "Bullish Market Mood",
      icon: <Sparkles className="w-8 h-8 text-violet-500" />,
    },
    {
      title: "Market Positioning",
      description:
        "NVIDIA now commands a valuation larger than most S&P 500 companies combined, positioning itself as the backbone of next-gen computing infrastructure.",
      tag: "Valuation & Influence",
      icon: <LineChart className="w-8 h-8 text-violet-500" />,
    },
    {
      title: "Recent News",
      description:
        "Launch of Blackwell B200 chip. Partnerships with Microsoft, Meta, Amazon. Expanding AI infrastructure.",
      tag: "Major Announcements",
      icon: <Newspaper className="w-8 h-8 text-violet-500" />,
    },
    {
      title: "What’s Going On",
      description:
        "NVIDIA’s GPU powering 80% of AI servers globally. Center of AI acceleration wave.",
      tag: "AI Industry Driver",
      icon: <TrendingUp className="w-8 h-8 text-violet-500" />,
    },
    {
      title: "Fundamental Drivers",
      description:
        "Revenue up 262% YoY. Gross margin steady above 70%. Global expansion in full swing.",
      tag: "Core Financials",
      icon: <BarChart className="w-8 h-8 text-violet-500" />,
    },
    {
      title: "Strategic Vision",
      description:
        "NVIDIA positions itself beyond GPU — enabling the infrastructure of AI transformation worldwide.",
      tag: "Visionary Execution",
      icon: <Lightbulb className="w-8 h-8 text-violet-500" />,
    },
  ];

  return (
    <>
      <div className="absolute inset-0 top-0 bg-black overflow-y-auto pt-24 pb-16">
        {/* Hero Section */}
        <div className="relative min-h-[80vh] flex items-center justify-center">
          <Particles
            className="absolute inset-0 -z-10"
            quantity={100}
            staticity={30}
            color="#ffffff"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-indigo-950/10 to-black z-0" />

          <div className="container relative z-10">
            <div className="flex flex-col items-center justify-center gap-8 text-center">
              <h1 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white via-blue-100 to-white/30">
                $NVDA Soars Past $4 Trillion
              </h1>
              <p className="text-xl text-zinc-300 max-w-2xl">
                NVIDIA hits $4T market cap. Here's a breakdown of what’s
                happening and why it matters.
              </p>
              <div className="relative w-full max-w-4xl rounded-xl border border-white/10 overflow-hidden">
                <Image
                  src="/nvda.png"
                  alt="NVDA Logo"
                  width={960}
                  height={540}
                  className="w-full h-auto object-contain"
                />
                <div className="absolute inset-0 z-10 pointer-events-none">
                  <BorderBeam />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* NVIDIA Market Overview */}
        <div className="relative container mx-auto px-4 max-w-6xl mt-24">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] rounded-full bg-violet-500/10 blur-[160px] z-0 pointer-events-none" />

          <h2 className="relative z-10 text-3xl md:text-4xl font-semibold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-br from-white via-violet-100 to-white/50">
            $NVDA Market Overview
          </h2>

          <div
            ref={statsRef}
            className="relative z-10 grid grid-cols-1 md:grid-cols-3 text-center gap-6 mb-16"
          >
            <div className="text-white">
              <h3 className="text-4xl font-bold">
                $
                {statsInView ? (
                  <CountUp end={165} duration={2.5} separator="," />
                ) : (
                  "0"
                )}
              </h3>
              <p className="text-zinc-400">Current Price</p>
            </div>
            <div className="text-white">
              <h3 className="text-4xl font-bold">
                {statsInView ? (
                  <CountUp end={4.02} duration={2.5} decimals={2} />
                ) : (
                  "0.00"
                )}
                T
              </h3>
              <p className="text-zinc-400">Market Cap</p>
            </div>
            <div className="text-white">
              <h3 className="text-4xl font-bold">
                {statsInView ? (
                  <CountUp end={53.12} duration={2.5} decimals={1} />
                ) : (
                  "0.0"
                )}
              </h3>
              <p className="text-zinc-400">P/E Ratio</p>
            </div>
          </div>
        </div>

        {/* Grid Section */}
        <div className="container mx-auto px-4 max-w-6xl pt-20">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-br from-white via-violet-100 to-white/50">
            $NVDA Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nvdaCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-black via-violet-950/20 to-zinc-900 border border-zinc-700/30 backdrop-blur-md rounded-xl p-6 space-y-4 hover:shadow-xl hover:shadow-white/10 transition"
              >
                <div>{card.icon}</div>
                <h3 className="text-xl font-semibold text-white">
                  {card.title}
                </h3>
                <p className="text-zinc-300">{card.description}</p>
                <span className="inline-block text-xs font-medium text-violet-400 bg-white/5 px-3 py-1 rounded-full">
                  {card.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-24 mt-32 bg-gradient-to-b from-black/30 to-transparent">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-medium mb-6 text-white">
              Ready to track $NVDA like a pro?
            </h2>
            <p className="text-lg text-zinc-300 mb-2">
              MRKT gives you edge-level insights for edge-level decisions.
            </p>
            <div className="flex justify-center pt-8">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link href="https://mrktedge.ai" target="_blank">
                  <Button className="group bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-90 px-6 py-3 text-white text-md font-medium">
                    Launch MRKT Dashboard
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};
