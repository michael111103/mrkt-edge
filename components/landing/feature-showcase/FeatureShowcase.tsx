"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import Safari from "@/components/ui/safari";
import Section from "../section";
import posthog from "posthog-js";
import FeatureMedia from "@/components/landing/feature-media/FeatureMedia";
import { features } from "./FEATURES";

export default function FeatureShowcase() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" && window.innerWidth <= 768);
  const sectionRef = useRef<HTMLDivElement>(null);
  const ref = useRef(null);
  const isInViewTracking = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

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
            {features.map((feature, index) => {
              return (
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
                      <div className="lg:col-span-8 scale-100 mb-16 sm:mb-24 md:mb-0 w-full max-w-[95%] xs:max-w-[90%] sm:max-w-[85%] lg:max-w-[90%] xl:max-w-[85%] mx-auto">
                        <Safari url="mrktedge.ai" className="w-full">
                          <div className="w-full h-full">
                            <FeatureMedia
                              feature={feature}
                              activeFeature={activeFeature}
                              index={index}
                              isMobile={isMobile}
                            />
                          </div>
                        </Safari>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
