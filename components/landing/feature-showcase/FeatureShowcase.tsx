"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Safari from "@/components/ui/safari";

interface Feature {
  id: string;
  title: string;
  description: string;
  image: string;
  video?: string;
}

const features: Feature[] = [
  {
    id: "market-recaps",
    title: "Daily Market Recaps",
    description:
      "Stay informed with comprehensive daily market summaries and key insights",
    image: "/features/market_recaps.png",
    video: "/features/market_recaps.mp4",
  },
  {
    id: "economic-calendar",
    title: "Economic Calendar",
    description:
      "Track important economic events and their potential market impact",
    image: "/features/economic_calendar.png",
    video: "/features/economic_calendar.mp4",
  },
  {
    id: "headlines",
    title: "Live Market Headlines",
    description:
      "Real-time market news and instant analysis of breaking events",
    image: "/features/headlines.png",
    video: "/features/market_headlines.mp4",
  },
  {
    id: "event-analysis",
    title: "Equities Analysis",
    description:
      "Deep dive analysis of economic events and their market implications",
    image: "/features/stock_analysis.png",
    video: "/features/stock_analysis.mp4",
  },
  {
    id: "fundamental-analysis",
    title: "Equities Fundamental Analysis",
    description: "Detailed fundamental analysis of stocks and market sectors",
    image: "/features/fundamental-analysis.png",
  },
  {
    id: "earnings",
    title: "Earnings",
    description: "Comprehensive earnings reports and analysis",
    image: "/features/earnings.png",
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
    <div
      ref={sectionRef}
      className={cn(
        "relative h-screen overflow-hidden bg-background/95 backdrop-blur-sm",
        isInView && "snap-center"
      )}
    >
      <div className="h-full">
        {/* Optional scroll indicator */}
        <motion.div
          className="absolute top-4 left-1/2 -translate-x-1/2 z-10"
          initial={{ opacity: 0 }}
          animate={{
            opacity: isInView ? 1 : 0,
            y: isInView ? 0 : -20,
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-background/80 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-muted-foreground">
            Scroll to explore features
          </div>
        </motion.div>

        {/* Feature Content */}
        <div className="relative h-full">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{
                opacity: activeFeature === index ? 1 : 0,
                scale: activeFeature === index ? 1 : 0.8,
                y: `${(index - activeFeature) * 100}%`,
              }}
              transition={{
                duration: 0.5,
                ease: [0.32, 0.72, 0, 1], // Custom easing for smoother animation
              }}
            >
              <div className="container max-w-[1400px] mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                  {/* Text content - stacks on mobile, takes 4 columns on desktop */}
                  <div className="lg:col-span-4 space-y-6 text-center lg:text-left">
                    <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
                      {feature.title}
                    </h2>
                    <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Video/Image container with Safari frame */}
                  <div className="lg:col-span-8">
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

        {/* Dock Navigation */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="bg-background/80 backdrop-blur-sm rounded-full p-3 flex gap-3 border border-border/50 shadow-lg">
            {features.map((feature, index) => (
              <motion.button
                key={feature.id}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-colors",
                  activeFeature === index
                    ? "bg-primary shadow-sm shadow-primary/50"
                    : "bg-muted hover:bg-muted-foreground/50"
                )}
                animate={{
                  scale: activeFeature === index ? 1.5 : 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                onClick={() => {
                  if (isTransitioning) return;
                  setIsTransitioning(true);
                  setActiveFeature(index);
                  setTimeout(() => {
                    setIsTransitioning(false);
                  }, 500);
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
