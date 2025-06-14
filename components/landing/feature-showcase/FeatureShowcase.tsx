"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import Safari from "@/components/ui/safari";
import Section from "../section";
import posthog from "posthog-js";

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
      "Get a quick, comprehensive summary of the day's market moves and key trends. Stay informed and ready to act, every single day.",
    image: "/features/market_recaps.png",
    video: "/features/market_recaps.mp4",
  },
  {
    id: "economic-calendar",
    title: "AI-Powered Economic Calendar",
    tab: "Economic Calendar",
    description:
      "Never miss an economic event again. Our AI analyzes events in real time to deliver insights on market impacts and trading opportunities.",
    image: "/features/economic_calendar.png",
    video: "/features/economic_calendar.mp4",
  },
  {
    id: "headlines",
    title: "Market News",
    tab: "Market News",
    description:
      "Stay ahead with real-time headlines and AI-powered analysis that breaks down how the news impacts key assets.",
    image: "/features/headlines.png",
    video: "/features/market_headlines.mp4",
  },
  {
    id: "market-sentiment",
    title: "Market Sentiment",
    tab: "Market Sentiment",
    description:
      "Get a real-time snapshot of market sentiment and technical analysis across key assets. Understand the 'why' behind price movements.",
    image: "/features/market_sentiment.png",
    video: "/features/sentiment.mp4",
  },
  {
    id: "equities-analysis",
    title: "Stock Analysis",
    tab: "Stock Analysis",
    description:
      "Dive deep into stock performance and market trends with AI-powered insights. Understand the impact of economic events on equities, get automated technical levels, price projections, AI predictions and uncover smarter investing opportunities.",
    image: "/features/stock_analysis.png",
    video: "/features/stock_analysis.mp4",
  },
  {
    id: "earnings",
    title: "Earnings Predictions",
    tab: "Earnings Predictions",
    description:
      "Analyze earnings like a pro with AI-driven insights. Identify trends, predict market reactions, and make informed decisions to maximize your gains.",
    image: "/features/earnings.png",
    video: "/features/earnings.mp4",
  },
  {
    id: "central-bank-positioning",
    title: "Central Banking Translations",
    tab: "Central Banking",
    description:
      "Simplify complex central bank decisions and understand their market impact. From rate hikes to strategy changes, keep your trading aligned with market movers.",
    image: "/features/central_bank_positioning.png",
    video: "/features/central_bank.mp4",
  },
];

export default function FeatureShowcase() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const ref = useRef(null);
  const isInViewTracking = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInViewTracking) {
      posthog.capture("feature_showcase_viewed", {
        once: true,
        variant: posthog.get_property("homepage_variant"),
      });
    }
  }, [isInViewTracking]);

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
      subtitle="One stop shop for full market coverage with MRKT AI insights"
      className="pt-16 sm:pt-20 md:pt-24"
    >
      <div
        ref={sectionRef}
        className={cn(
          "relative min-h-[800px] h-screen overflow-hidden bg-background/95 backdrop-blur-sm pb-16 sm:pb-24 md:pb-0",
          isInView && "snap-center"
        )}
      >
        <div className="h-full" ref={ref}>
          {/* Navigation Dock */}
          <div className="absolute top-28 sm:top-24 md:top-16 lg:top-12 left-1/2 -translate-x-1/2 z-10">
            <div className="flex flex-col items-center gap-3">
              {/* Make the dock scrollable on mobile */}
              <div className="relative w-screen md:w-auto px-4 md:px-0">
                <div className="bg-background/80 backdrop-blur-sm rounded-2xl px-6 py-2 flex gap-4 md:gap-6 border border-border/50 shadow-lg overflow-x-auto max-w-full scrollbar-hide">
                  {features.map((feature, index) => (
                    <motion.button
                      key={feature.id}
                      className="relative shrink-0"
                      onClick={() => {
                        posthog.capture("feature_showcase_tab_clicked", {
                          feature: feature.tab,
                          variant: posthog.get_property("homepage_variant"),
                        });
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
          </div>

          {/* Feature Content */}
          <div className="relative h-full -mt-8 sm:-mt-16 md:-mt-32 lg:-mt-48">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                className="absolute inset-0 flex items-center justify-center pt-36 sm:pt-32 md:pt-24 lg:pt-0 pb-16 sm:pb-24 md:pb-0"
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
                    {/* Text content */}
                    <div className="lg:col-span-4 space-y-8 text-center lg:text-left mt-24 sm:mt-20 md:mt-16 lg:mt-0">
                      <h2 className="text-xl lg:text-5xl font-normal tracking-tight">
                        {feature.title}
                      </h2>
                      <p className="text-md lg:text-lg font-light text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    {/* Video/Image container */}
                    <div className="lg:col-span-8 scale-100 mb-16 sm:mb-24 md:mb-0">
                      <Safari url="mrktedge.ai" className="w-full">
                        <div className="w-full h-full">
                          {feature.video ? (
                            <>
                              {typeof window !== "undefined" &&
                              window.innerWidth <= 768 ? (
                                <img
                                  src={feature.image.replace(".mp4", ".gif")}
                                  alt={feature.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <video
                                  muted
                                  loop
                                  playsInline
                                  preload="auto"
                                  webkit-playsinline="true"
                                  className="w-full h-full object-cover bg-background"
                                  onError={(e) => {
                                    console.error("Video failed to load:", e);
                                  }}
                                  poster={feature.image || undefined}
                                  ref={(el) => {
                                    if (el) {
                                      if (activeFeature === index) {
                                        const playVideo = () => {
                                          el.play().catch((error) => {
                                            console.log(
                                              "Autoplay prevented:",
                                              error
                                            );
                                            document.addEventListener(
                                              "click",
                                              () => {
                                                el.play().catch(() => {});
                                              },
                                              { once: true }
                                            );
                                          });
                                        };

                                        if (el.readyState >= 2) {
                                          playVideo();
                                        } else {
                                          el.addEventListener(
                                            "loadeddata",
                                            playVideo
                                          );
                                        }
                                      } else {
                                        el.pause();
                                      }
                                    }
                                  }}
                                >
                                  <source
                                    src={feature.video}
                                    type="video/mp4"
                                    onError={(e) => {
                                      console.error(
                                        "Source failed to load:",
                                        e
                                      );
                                    }}
                                  />
                                </video>
                              )}
                            </>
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
