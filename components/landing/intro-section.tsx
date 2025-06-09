"use client";

import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { BorderBeam } from "../magicui/border-beam";
import Particles from "../magicui/particles";
import { MrktBrain } from "../MrktBrain";
import { cn, redirectToAuth } from "@/lib/utils";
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
    image: "/currencies_dashboard_feb_2025_2.png",
  },
  {
    id: "equities",
    label: "Equities",
    image: "/equities_dashboard_feb_2025_2.png",
  },
];

const IntroSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const handleScrollToPricing = () => {
    const pricingSection = document.getElementById("features");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="relative">
        <Particles
          className="absolute inset-0 -z-10"
          quantity={100}
          staticity={30}
          color="#ffffff"
        />
        <section
          id="hero"
          className="relative mx-auto mt-24 sm:mt-24 max-w-[85rem] px-4 sm:px-6 text-center md:px-8"
        >
          {/* Brain icon container with decorative elements */}
          <motion.div
            className="flex items-center justify-center cursor-pointer group scale-75 sm:scale-100"
            onClick={handleScrollToPricing}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            whileHover={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            {/* Brain icon with cloud-like effect */}
            <div className="relative mx-4">
              {/* Animated analysis rings */}
              <motion.div
                className="absolute -inset-16 rounded-full border border-violet-500/20"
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
                className="absolute -inset-12 rounded-full border border-blue-400/20"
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
              {/* Soft outer glow */}
              <div className="absolute -inset-16 rounded-full bg-violet-500/5 blur-3xl" />
              {/* Subtle middle glow */}
              <div className="absolute -inset-8 rounded-full bg-indigo-400/5 blur-2xl" />
              {/* Container */}
              <div className="relative rounded-full bg-gradient-to-b from-violet-500/[0.03] to-transparent p-2 backdrop-blur-sm">
                <MrktBrain
                  variant="icon"
                  className="!bg-transparent !border-0 [&>svg]:w-24 [&>svg]:h-24 [&>svg]:text-violet-400/90 transition-transform group-hover:[&>svg]:text-violet-300"
                />
              </div>
              {/* Subtle sparkles */}
              <div className="absolute right-0 top-0 h-1.5 w-1.5 rounded-full bg-indigo-400/50" />
              <div className="absolute -left-3 bottom-0 h-1.5 w-1.5 rounded-full bg-violet-400/50" />
            </div>
          </motion.div>

          <h1 className="mt-4 bg-gradient-to-br dark:from-white from-black from-30% dark:to-white/40 to-black/40 bg-clip-text pb-4 sm:pb-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-none tracking-tight text-transparent text-balance translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            Your Edge in the Financial Markets.{" "}
            <span className="mt-12 bg-gradient-to-r from-violet-700 via-blue-600 to-violet-700 dark:from-violet-500 dark:via-blue-400 dark:to-violet-500 bg-clip-text text-transparent">
              Powered by AI.
            </span>
          </h1>
          <h3 className="text-lg sm:text-xl text-balance text-muted-foreground mb-6 max-w-[50rem] mx-auto">
            Outsmart the markets with AI-driven insights, real-time market
            sentiment analysis, and data-backed models. Start investing like a
            pro today.
          </h3>

          {/* Call to action button */}
          <div className="mb-8">
            <motion.button
              className="inline-flex items-center justify-center px-6 py-3 text-md font-medium transition-colors rounded-full
                bg-gradient-to-r from-violet-600 to-blue-600 dark:from-violet-500 dark:to-blue-500
                text-white hover:opacity-90
                shadow-lg shadow-violet-500/25"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => redirectToAuth({ cta: "hero_cta" })}
            >
              Power up your trading with AI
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
          <div className="mb-4">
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
            className="relative animate-fade-up opacity-0 [--animation-delay:400ms] [perspective:2000px] mx-[-1rem] sm:mx-0 after:absolute after:inset-0 after:z-50 after:[background:linear-gradient(to_top,rgba(0,0,0,0.75),transparent_70%)]"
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
                    className="hidden relative w-full h-full rounded-lg border object-contain dark:block"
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

export default IntroSection;
