"use client";

import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { motion } from "framer-motion";

import { cn, redirectToAuth } from "@/lib/utils";
import { BorderBeam } from "@/components/magicui/border-beam";
import posthog from "posthog-js";

const tabs = [
  {
    id: "home",
    label: "Home",
    image: "/mrkt_view.png",
  },
  {
    id: "currencies",
    label: "Currencies",
    image: "/currencies_dashboard.png",
  },
  {
    id: "equities",
    label: "Equities",
    image: "/equities_dashboard.png",
  },
];

export const Hero = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <div className="pt-24 px-24">
        <section
          id="hero"
          className="relative mx-auto my-36 sm:mt-24 max-w-[85rem] px-4 sm:px-6 md:px-8"
        >
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Text and button section */}
            <div className="flex-1 text-left">
              <h1 className="mt-4 bg-gradient-to-br dark:from-white from-black from-30% dark:to-white/40 to-black/40 bg-clip-text pb-4 sm:pb-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-none tracking-tight text-transparent translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                Trade Like A <br></br>Market Maker
              </h1>
              <h3 className="text-lg sm:text-xl text-balance text-muted-foreground mb-6 max-w-[50rem]">
                We deliver institutional-grade data to retail traders,
                simplified and{" "}
                <span className="bg-gradient-to-r from-violet-700 via-blue-600 to-violet-700 dark:from-violet-500 dark:via-blue-400 dark:to-violet-500 bg-clip-text text-transparent"></span>
                made actionable with AI.
              </h3>
              <div className="flex flex-row gap-4">
                <div className="flex flex-col gap-4 w-full">
                  <div className="flex gap-4">
                    <div className="w-1/2 flex items-center justify-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-full p-3 text-center">
                      <div className="text-md text-muted-foreground">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-4 h-4 inline mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                          />
                        </svg>
                        5000+ Events Analyzed
                      </div>
                    </div>
                    <div className="w-1/2 flex items-center justify-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-full p-3 text-center">
                      <div className="text-md text-muted-foreground">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-4 h-4 inline mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                          />
                        </svg>
                        +30% Win Rate
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-1/3 flex items-center justify-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-full p-3 text-center">
                      <div className="text-md text-muted-foreground">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-4 h-4 inline mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                        1000+ Users
                      </div>
                    </div>
                    <div className="w-2/3 flex items-center justify-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-full p-3 text-center">
                      <div className="text-md text-muted-foreground">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-4 h-4 inline mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                          />
                        </svg>
                        200K+ Headlines Analyzed
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="py-6">
                <motion.button
                  className="inline-flex items-center justify-center px-20 py-3 text-md font-medium transition-colors rounded-full
                    bg-gradient-to-r from-violet-600 to-blue-600 dark:from-violet-500 dark:to-blue-500
                    text-white hover:opacity-90
                    shadow-lg shadow-violet-500/25"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => redirectToAuth({ cta: "hero_cta" })}
                >
                  Unlock MRKT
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
                </motion.button>
              </div>
            </div>

            {/* Image section */}
            <div className="flex-1">
              <div className="w-full max-w-[600px] h-[400px] bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 flex items-center justify-center">
                <span className="text-gray-500 dark:text-gray-400 text-lg font-medium">
                  Hero Image Placeholder
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
