"use client";

import HeroSection from "@/components/landing/hero-section";
import IntroSection from "@/components/landing/intro-section";
import { useEffect, useRef } from "react";

export default function Page() {
  const introRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === heroRef.current) {
            if (entry.isIntersecting) {
              entry.target.classList.add("opacity-100");
              introRef.current?.classList.add("opacity-0");
            } else {
              entry.target.classList.remove("opacity-100");
              introRef.current?.classList.remove("opacity-0");
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="h-screen overflow-y-auto overflow-x-hidden">
      <div ref={introRef} className="transition-opacity duration-500">
        <IntroSection />
      </div>
      <div ref={heroRef} className="opacity-0 transition-opacity duration-500">
        <HeroSection />
      </div>
      {/* <ClientSection /> */}
      {/* <SphereMask /> */}
      {/* <PricingSection />
      <CallToActionSection /> */}
    </div>
  );
}
