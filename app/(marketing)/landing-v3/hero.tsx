"use client";

import { motion } from "framer-motion";

import { redirectToAuth } from "@/lib/utils";

export const Hero = () => {
  return (
    <>
      <div>
        <section id="hero" className="relative mx-auto sm:mt-24">
          <div className="mt-24 flex flex-col lg:flex-row items-center lg:gap-12">
            {/* Text and button section */}
            <div className="lg:ml-[8rem] flex-1">
              <div className="text-center sm:text-left mx-auto max-w-[500px]">
                <h1 className="mt-4 ml-0 sm:ml-0 text-center sm:text-left bg-gradient-to-br dark:from-white from-black from-30% dark:to-white/40 to-black/40 bg-clip-text pb-4 sm:pb-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-none tracking-tight text-transparent translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                  Trade Like A <br></br>{" "}
                  <span className="mt-12 bg-gradient-to-r from-violet-700 via-blue-600 to-violet-700 dark:from-violet-500 dark:via-blue-400 dark:to-violet-500 bg-clip-text text-transparent">
                    {" "}
                    Market Maker
                  </span>
                </h1>
                <h3 className="text-lg ml-0 sm:ml-0 text-center sm:text-left sm:text-xl text-balance text-muted-foreground mb-6 max-w-[50rem]">
                  We deliver institutional-grade data to retail traders,
                  simplified and{" "}
                  <span className="bg-gradient-to-r from-violet-700 via-blue-600 to-violet-700 dark:from-violet-500 dark:via-blue-400 dark:to-violet-500 bg-clip-text text-transparent"></span>
                  made actionable with AI.
                </h3>

                <div className="py-6 flex justify-center lg:justify-start">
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
            </div>

            {/* Image section */}
            <div className="flex-1 mt-[-58px] sm:mt-0">
              <img
                src="/features/hero.png"
                alt="Hero Image"
                className="w-full h-auto min-w-[500px] "
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
