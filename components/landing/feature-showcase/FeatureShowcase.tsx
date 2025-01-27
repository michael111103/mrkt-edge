"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Safari from "@/components/ui/safari";
import Section from "../section";

interface Feature {
  id: string;
  title: string;
  tab: string;
  description: string;
  image: string;
  video?: string;
}

const features: Feature[] = [
  {
    id: "market-recaps",
    title: "Daily Market Recap",
    tab: "Daily Market Recap",
    description:
      "Stay informed with comprehensive daily market summaries and key insights",
    image: "/features/market_recaps.png",
    video: "/features/market_recaps.mp4",
  },
  {
    id: "economic-calendar",
    title: "AI-Powered Economic Calendar",
    tab: "Economic Calendar",
    description:
      "Every economic event analyzed by AI in real-time. Get instant insights on market impact and trading opportunities.",
    image: "/features/economic_calendar.png",
    video: "/features/economic_calendar.mp4",
  },
  {
    id: "headlines",
    title: "Market News",
    tab: "Market News",
    description:
      "Real-time market headlines with AI-driven asset impact analysis.",
    image: "/features/headlines.png",
    video: "/features/market_headlines.mp4",
  },
  {
    id: "equities-analysis",
    title: "Equities Analysis",
    tab: "Equities",
    description:
      "Deep dive analysis of economic events and their market implications",
    image: "/features/stock_analysis.png",
    video: "/features/stock_analysis.mp4",
  },
  {
    id: "earnings",
    title: "Earnings",
    tab: "Earnings",
    description: "Comprehensive earnings reports and analysis",
    image: "/features/earnings.png",
    video: "/features/earnings.mp4",
  },
  {
    id: "central-bank-positioning",
    title: "Central Banking Breakdowns",
    tab: "Central Banking",
    description: "Comprehensive earnings reports and analysis",
    image: "/features/central_bank_positioning.png",
    video: "/features/central_bank.mp4",
  },
];

export default function FeatureShowcase() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleWheel = (e: WheelEvent) => {
    // Only handle wheel events when section is in view
    if (!isInView) return;

    if (isTransitioning) {
      e.preventDefault();
      return;
    }

    const direction = e.deltaY > 0 ? 1 : -1;
    const nextFeature = activeFeature + direction;

    // If we're not at the edges, handle the feature transition
    if (nextFeature >= 0 && nextFeature < features.length) {
      e.preventDefault();
      setIsTransitioning(true);
      setActiveFeature(nextFeature);

      setTimeout(() => {
        setIsTransitioning(false);
      }, 500);
    }
    // If we're at the edges, don't prevent default to allow normal scrolling
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Create intersection observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        threshold: 0.5, // Reduced threshold to make transition smoother
      }
    );

    // Start observing the section
    observer.observe(section);

    // Add wheel event listener
    section.addEventListener("wheel", handleWheel, { passive: false });

    // Cleanup
    return () => {
      observer.disconnect();
      section.removeEventListener("wheel", handleWheel);
    };
  }, [activeFeature, isTransitioning, isInView]);

  return (
    <Section
      title="Features"
      subtitle="Everything you need to understand the markets."
    >
      <div
        ref={sectionRef}
        className={cn(
          "relative h-screen overflow-hidden bg-background/95 backdrop-blur-sm",
          isInView && "snap-center"
        )}
      >
        <div className="h-full">
          {/* Navigation Dock - Hidden on mobile */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 z-10 hidden md:block">
            <div className="flex flex-col items-center gap-3">
              <div className="w-48 h-1 mb-2 bg-border/50 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary"
                  initial={false}
                  animate={{
                    width: `${((activeFeature + 1) / features.length) * 100}%`,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                  }}
                />
              </div>
              {/* Navigation Dock */}
              <div className="bg-background/80 backdrop-blur-sm rounded-2xl px-6 py-2 flex gap-6 border border-border/50 shadow-lg">
                {features.map((feature, index) => (
                  <motion.button
                    key={feature.id}
                    className="relative"
                    onClick={() => {
                      if (isTransitioning) return;
                      setIsTransitioning(true);
                      setActiveFeature(index);
                      setTimeout(() => {
                        setIsTransitioning(false);
                      }, 500);
                    }}
                  >
                    {activeFeature === index && (
                      <motion.div
                        className="absolute inset-0 -mx-2 bg-primary/10 rounded-lg"
                        layoutId="activeFeature"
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
                        activeFeature === index
                          ? "text-primary"
                          : "text-muted-foreground hover:text-primary/70"
                      )}
                    >
                      {feature.tab}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Progress Bar - Visible only on mobile */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 w-48 md:hidden">
            <div className="h-1 bg-border/50 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary"
                initial={false}
                animate={{
                  width: `${((activeFeature + 1) / features.length) * 100}%`,
                }}
                transition={{
                  duration: 0.3,
                  ease: "easeInOut",
                }}
              />
            </div>
          </div>

          {/* Feature Content */}
          <div className="relative h-full -mt-48">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: activeFeature === index ? 1 : 0,
                  y: `${(index - activeFeature) * 50}%`,
                }}
                transition={{
                  opacity: {
                    duration: 0.3,
                    ease: "easeInOut",
                  },
                  y: {
                    duration: 0.3,
                    ease: "easeInOut",
                  },
                }}
              >
                <div className="container max-w-[1600px] mx-auto px-4">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-24 items-center">
                    {/* Text content - adjusted text sizes and spacing */}
                    <div className="lg:col-span-4 space-y-8 text-center lg:text-left">
                      <h2 className="text-3xl lg:text-5xl font-normal tracking-tight">
                        {feature.title}
                      </h2>
                      <p className="text-xl lg:text-xl text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    {/* Video/Image container with Safari frame - increased size */}
                    <div className="lg:col-span-8 scale-100">
                      <Safari url="mrktedge.ai" className="w-full">
                        <div className="w-full h-full">
                          {feature.video ? (
                            <video
                              autoPlay
                              muted
                              loop
                              playsInline
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                console.error("Video failed to load:", e);
                              }}
                              poster={feature.image}
                            >
                              <source
                                src={feature.video}
                                type="video/mp4"
                                onError={(e) => {
                                  console.error("Source failed to load:", e);
                                }}
                              />
                            </video>
                          ) : (
                            <img
                              src={feature.image}
                              alt={feature.title}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                      </Safari>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
