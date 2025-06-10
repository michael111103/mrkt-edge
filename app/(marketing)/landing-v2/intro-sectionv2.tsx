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

export const IntroSectionV2 = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <div className="pt-24">
        <section
          id="hero"
          className="relative mx-auto my-36 sm:mt-24 max-w-[85rem] px-4 sm:px-6 text-center md:px-8"
        >
          <h1 className="mt-4 bg-gradient-to-br dark:from-white from-black from-30% dark:to-white/40 to-black/40 bg-clip-text pb-4 sm:pb-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-none tracking-tight text-transparent text-balance translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            Trade Like A
            <span className="mt-12 bg-gradient-to-r from-violet-700 via-blue-600 to-violet-700 dark:from-violet-500 dark:via-blue-400 dark:to-violet-500 bg-clip-text text-transparent">
              {" "}
              Market Maker
            </span>
          </h1>
          <h3 className="text-lg sm:text-xl text-balance text-muted-foreground mb-6 max-w-[50rem] mx-auto">
            We deliver institutional-grade data to retail traders, simplified
            and{" "}
            <span className="bg-gradient-to-r from-violet-700 via-blue-600 to-violet-700 dark:from-violet-500 dark:via-blue-400 dark:to-violet-500 bg-clip-text text-transparent"></span>
            made actionable with AI.
          </h3>
          <div className="py-12">
            <motion.button
              className="inline-flex items-center justify-center px-6 py-3 text-md font-medium transition-colors rounded-full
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

          {/* Tabs navigation - updated positioning */}
          <div className="mb-8">
            <div className="inline-flex bg-background/80 backdrop-blur-sm rounded-2xl px-4 py-2 gap-4 border border-border/50 shadow-lg">
              {tabs.map((tab, index) => (
                <motion.button
                  key={tab.id}
                  className="relative"
                  onClick={() => {
                    setActiveTab(index);
                    posthog.capture("intro_section_tab_clicked", {
                      tab: tab.label,
                      variant: posthog.get_property("homepage_variant"),
                    });
                  }}
                >
                  {activeTab === index && (
                    <motion.div
                      className="absolute inset-0 -mx-2 bg-primary/10 rounded-lg"
                      layoutId="activeTab"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                  <span
                    className={cn(
                      "relative block text-sm font-medium whitespace-nowrap transition-colors px-2 py-1.5",
                      activeTab === index
                        ? "text-primary"
                        : "text-muted-foreground hover:text-primary/70"
                    )}
                  >
                    {tab.label}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Image section */}
          <div
            ref={ref}
            className="relative animate-fade-up opacity-0 [--animation-delay:400ms] [perspective:2000px] mx-[-1rem] sm:mx-0 after:absolute after:inset-0 after:z-50 after:[background:linear-gradient(to_top,rgba(0,0,0,0.75),transparent_70%)] rounded-[10px]"
          >
            <div
              className={`rounded-xl border border-white/20 bg-white bg-opacity-[0.01] before:absolute before:bottom-1/2 before:left-0 before:top-0 before:h-full before:w-full before:opacity-0 before:[filter:blur(140px)] before:[background-image:linear-gradient(to_bottom,var(--color-one),var(--color-one),transparent_80%)] ${
                inView ? "before:animate-image-glow" : ""
              }`}
            >
              <BorderBeam
                size={200}
                duration={12}
                delay={11}
                colorFrom="var(--color-one)"
                colorTo="var(--color-two)"
              />
              <div className="relative">
                {tabs.map((tab, index) => (
                  <motion.img
                    key={tab.id}
                    src={tab.image}
                    alt={`${tab.label} Dashboard`}
                    className="hidden relative rounded-[10px] w-full h-full border object-contain dark:block"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: activeTab === index ? 1 : 0,
                      scale: activeTab === index ? 1 : 0.8,
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0.32, 0.72, 0, 1],
                    }}
                    style={{
                      position: index === 0 ? "relative" : "absolute",
                      top: 0,
                      left: 0,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
