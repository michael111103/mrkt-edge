"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Globe, Shield, BarChart, Zap } from "lucide-react";
import { motion } from "framer-motion";
import Particles from "@/components/magicui/particles";
import { useRef, useState } from "react";
import { BorderBeam } from "@/components/magicui/border-beam";

export default function PartnershipsPage() {
  const [isHovering, setIsHovering] = useState(false);
  const ref = useRef(null);

  return (
    <>
      <SiteHeader />
      <div className="absolute inset-0 top-0 bg-black overflow-y-auto pt-24 pb-16">
        {/* Hero Section */}
        <div className="relative min-h-[80vh] flex items-center justify-center">
          <Particles
            className="absolute inset-0 -z-10"
            quantity={100}
            staticity={30}
            color="#ffffff"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-indigo-950/10 to-black z-0"></div>

          <div className="container relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="w-full md:w-1/2 space-y-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="h-1 w-12 bg-violet-600"></div>
                  <span className="text-violet-500 text-sm font-semibold uppercase tracking-wider">
                    Our Trusted Broker
                  </span>
                </div>

                <h1 className="text-5xl md:text-6xl font-medium bg-clip-text text-transparent bg-gradient-to-br from-white from-30% via-blue-100 to-white/40">
                  MRKT × Dominion Markets
                </h1>

                <div className="mt-6 space-y-8">
                  <h2 className="text-3xl font-light tracking-tight text-white">
                    Where elite insights meet elite execution.
                  </h2>

                  <p className="text-xl text-zinc-300">
                    We've teamed up with Dominion Markets — a top-tier,
                    regulated broker — to give you everything you need to trade
                    like a pro.
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">⚡️</div>
                      <div className="text-lg text-white/90">
                        Real-time MRKT intel
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">🔒</div>
                      <div className="text-lg text-white/90">
                        Dominion's trusted execution
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">💸</div>
                      <div className="text-lg text-white/90">
                        Lightning-fast trades, lowest latency
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-violet-500/10 to-blue-500/10 rounded-lg p-6 border border-zinc-700/30">
                    <p className="text-xl font-medium text-white">
                      This isn't just a partnership — it's your unfair
                      advantage.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-8">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      href="https://dominionmarkets.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="group bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-90 shadow-lg shadow-violet-500/25 px-6 py-3 text-white text-md font-medium">
                        Explore Dominion Markets
                        <motion.svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-4 h-4 ml-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          initial={{ x: 0 }}
                          animate={{ x: [0, 4, 0] }}
                          transition={{
                            repeat: Infinity,
                            duration: 1.5,
                            ease: "easeInOut",
                          }}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </motion.svg>
                      </Button>
                    </Link>
                  </motion.div>
                  <Link href="#benefits">
                    <Button
                      variant="outline"
                      className="px-6 py-3 text-md font-medium border-zinc-700 hover:bg-zinc-800/50"
                    >
                      Partnership Benefits
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="w-full md:w-1/2 flex justify-center">
                <motion.div
                  className="relative"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {/* Soft outer glow */}
                  <div className="absolute -inset-20 rounded-full bg-violet-500/5 blur-3xl"></div>
                  {/* Subtle middle glow */}
                  <div className="absolute -inset-12 rounded-full bg-indigo-400/5 blur-2xl"></div>

                  <div className="relative flex items-center justify-center space-x-10 p-8">
                    <div className="flex flex-col items-center">
                      <div className="text-6xl md:text-7xl font-light tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white from-30% to-white/60">
                        MRKT
                      </div>
                    </div>

                    <div className="text-6xl md:text-7xl font-light text-white">
                      ×
                    </div>

                    <div className="relative h-36 w-36">
                      <Image
                        src="/dominion.svg"
                        alt="Dominion Markets Logo"
                        fill
                        style={{ objectFit: "contain" }}
                      />
                    </div>
                  </div>

                  {/* Animated rings */}
                  <motion.div
                    className="absolute -inset-14 rounded-full border border-violet-500/20"
                    animate={{
                      scale: [1, 1.05, 1],
                      opacity: isHovering ? [0.3, 0.5, 0.3] : [0.1, 0.2, 0.1],
                      rotate: 360,
                    }}
                    transition={{
                      duration: isHovering ? 3 : 5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <motion.div
                    className="absolute -inset-8 rounded-full border border-blue-400/20"
                    animate={{
                      scale: [1.1, 1, 1.1],
                      opacity: isHovering ? [0.5, 0.3, 0.5] : [0.2, 0.1, 0.2],
                      rotate: -360,
                    }}
                    transition={{
                      duration: isHovering ? 3 : 5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  {/* Subtle sparkles */}
                  <div className="absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-indigo-400/80" />
                  <div className="absolute -left-3 bottom-4 h-1.5 w-1.5 rounded-full bg-violet-400/80" />
                  <div className="absolute left-1/2 top-1/3 h-2 w-2 rounded-full bg-blue-400/80" />
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Collaboration Description */}
        <div className="bg-gradient-to-b from-black to-zinc-900 py-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-medium mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white from-30% to-white/60">
                  Transforming Market Analysis and Trading
                </h2>
                <p className="text-lg text-zinc-300 mb-8">
                  The collaboration between MRKT and Dominion Markets represents
                  a significant leap forward in how traders access and act on
                  market intelligence. By combining MRKT's advanced AI-driven
                  analytics with Dominion Markets' robust trading
                  infrastructure, we're creating an ecosystem where insight
                  meets execution seamlessly.
                </p>
                <p className="text-lg text-zinc-300">
                  This strategic partnership enables traders to move from
                  data-driven insights to market positions in a fraction of the
                  time previously required, all while benefiting from the
                  institutional-grade security and reliability that both
                  platforms are known for.
                </p>
              </div>

              <div className="w-full md:w-1/2 bg-white/[0.01] backdrop-blur-sm rounded-xl border border-white/20 p-1 z-10 relative">
                <div
                  className="bg-black/40 rounded-xl p-8 border border-zinc-800 h-full relative"
                  style={
                    {
                      "--color-one": "rgb(124, 58, 237, 0.1)",
                      "--color-two": "rgb(37, 99, 235, 0.1)",
                    } as React.CSSProperties
                  }
                >
                  <BorderBeam
                    size={200}
                    duration={12}
                    delay={11}
                    colorFrom="var(--color-one)"
                    colorTo="var(--color-two)"
                  />
                  <h3 className="text-2xl font-medium mb-6 text-center">
                    Partnership Highlights
                  </h3>
                  <div className="space-y-6">
                    <div className="flex gap-4 items-start">
                      <div className="bg-violet-600/20 p-3 rounded-lg">
                        <Zap className="h-6 w-6 text-violet-400" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-1">
                          One-Click Trading
                        </h4>
                        <p className="text-zinc-400">
                          Execute trades directly from MRKT's analytics
                          dashboard through Dominion Markets' platform
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="bg-violet-600/20 p-3 rounded-lg">
                        <BarChart className="h-6 w-6 text-violet-400" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-1">
                          Enhanced Analytics
                        </h4>
                        <p className="text-zinc-400">
                          Access exclusive market insights and proprietary data
                          from both platforms
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="bg-violet-600/20 p-3 rounded-lg">
                        <Shield className="h-6 w-6 text-violet-400" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-1">
                          Enterprise-Grade Security
                        </h4>
                        <p className="text-zinc-400">
                          Benefit from the combined security infrastructure of
                          both platforms
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="bg-violet-600/20 p-3 rounded-lg">
                        <Globe className="h-6 w-6 text-violet-400" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-1">
                          Global Market Access
                        </h4>
                        <p className="text-zinc-400">
                          Trade across multiple asset classes and global markets
                          with ease
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div
          id="benefits"
          className="py-24 bg-gradient-to-b from-zinc-900 to-black"
        >
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-medium mb-4 bg-clip-text text-transparent bg-gradient-to-br from-white via-violet-100 to-white/40">
                The Power of Collaboration
              </h2>
              <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
                Discover how MRKT and Dominion Markets are transforming the
                trading experience together
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefitCards.map((card, index) => (
                <motion.div
                  key={index}
                  className="bg-white/[0.01] backdrop-blur-sm rounded-xl border border-white/20 p-1 overflow-hidden"
                  whileHover={{
                    y: -5,
                    boxShadow: "0 10px 30px -15px rgba(124, 58, 237, 0.2)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="h-full bg-black/40 rounded-xl p-8 border border-zinc-800 flex flex-col relative overflow-hidden">
                    <div
                      className="absolute rounded-full -right-24 -top-24 w-48 h-48 opacity-20 blur-3xl"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(124, 58, 237, 0.3) 0%, rgba(37, 99, 235, 0.2) 50%, transparent 70%)",
                      }}
                    />
                    <div className="mb-6 p-4 bg-violet-600/10 rounded-lg w-fit">
                      {card.icon}
                    </div>
                    <h3 className="text-xl font-medium mb-3">{card.title}</h3>
                    <p className="text-zinc-400 mb-6 flex-grow">
                      {card.description}
                    </p>
                    <div className="pt-4 border-t border-zinc-800">
                      <span className="text-violet-400 text-sm font-semibold">
                        {card.tag}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-24 relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.1),transparent_70%)]"></div>
          <div className="container mx-auto px-4 max-w-6xl relative z-10">
            <div className="bg-white/[0.01] backdrop-blur-xl p-1 rounded-2xl">
              <div className="bg-black/40 rounded-2xl border border-zinc-800 p-12 md:p-16">
                <div className="max-w-3xl mx-auto text-center">
                  <h2 className="text-3xl md:text-4xl font-medium mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white/40">
                    Experience the Future of Trading
                  </h2>
                  <p className="text-xl text-zinc-300 mb-10">
                    Join MRKT and Dominion Markets today to access a
                    revolutionary trading experience that combines cutting-edge
                    analytics with premium execution.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link href="https://app.mrktedge.ai/auth">
                        <Button className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-90 shadow-lg shadow-violet-500/25 px-8 py-4 text-lg font-medium">
                          Get Started with MRKT
                          <motion.svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-4 h-4 ml-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            initial={{ x: 0 }}
                            animate={{ x: [0, 4, 0] }}
                            transition={{
                              repeat: Infinity,
                              duration: 1.5,
                              ease: "easeInOut",
                            }}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 7l5 5m0 0l-5 5m5-5H6"
                            />
                          </motion.svg>
                        </Button>
                      </Link>
                    </motion.div>
                    <Link
                      href="https://dominionmarkets.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        variant="outline"
                        className="w-full sm:w-auto px-8 py-4 text-lg font-medium border-zinc-700 hover:bg-zinc-800/50"
                      >
                        Explore Dominion Markets
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <Footer />
        </div>
      </div>
    </>
  );
}

// Benefit cards data
const benefitCards = [
  {
    title: "Seamless Trading Experience",
    description:
      "Trade directly from MRKT's analytics dashboard through Dominion Markets' platform. No more switching between apps or platforms.",
    tag: "MRKT + Dominion Markets Integration",
    icon: (
      <svg
        className="w-8 h-8 text-violet-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
    ),
  },
  {
    title: "Enhanced Market Data",
    description:
      "Access premium market insights and proprietary research from Dominion Markets' expert analysts, integrated directly into MRKT's interface.",
    tag: "Real-time Market Intelligence",
    icon: (
      <svg
        className="w-8 h-8 text-violet-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
  },
  {
    title: "Exclusive Trading Terms",
    description:
      "MRKT users enjoy special account terms, reduced fees, and priority customer support when trading through Dominion Markets.",
    tag: "Preferential Trading Conditions",
    icon: (
      <svg
        className="w-8 h-8 text-violet-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: "Faster Execution",
    description:
      "Benefit from optimized order routing and priority execution when trading through the integrated MRKT × Dominion Markets system.",
    tag: "Optimized Trading Performance",
    icon: (
      <svg
        className="w-8 h-8 text-violet-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
  },
  {
    title: "Customized Analytics",
    description:
      "Access personalized market analysis tailored to your specific trading strategies and preferences, powered by both platforms.",
    tag: "Personalized Trading Intelligence",
    icon: (
      <svg
        className="w-8 h-8 text-violet-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
        />
      </svg>
    ),
  },
  {
    title: "Enterprise Security",
    description:
      "Enjoy institutional-grade security measures that protect your data and transactions across both platforms.",
    tag: "Advanced Security Infrastructure",
    icon: (
      <svg
        className="w-8 h-8 text-violet-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
  },
];
