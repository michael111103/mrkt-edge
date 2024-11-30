"use client";

import Footer from "@/components/Footer";
import { AnnouncementBanner } from "@/components/landing/announcement-banner";
import BentoGrid from "@/components/landing/BentoGrid";
import { CallToAction } from "@/components/landing/call-to-action";
import FAQSection from "@/components/landing/faq-section";
import IntroSection from "@/components/landing/intro-section";
import PartnersSection from "@/components/landing/partners/partners-section";
import PricingSection from "@/components/landing/pricing/PricingSection";
import ProblemSection from "@/components/landing/problem-section";
import SolutionSection from "@/components/landing/solution";
import { SiteHeader } from "@/components/site-header";
import Testimonials from "@/components/testimonials/testimonials";
import { useEffect, useRef } from "react";

export default function Page() {
  const introRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === featuresRef.current) {
            if (entry.isIntersecting) {
              entry.target.classList.add("opacity-100");
              introRef.current?.classList.add("opacity-0");
            } else {
              entry.target.classList.remove("opacity-100");
              introRef.current?.classList.remove("opacity-0");
            }
          } else if (entry.target === pricingRef.current) {
            if (entry.isIntersecting) {
              entry.target.classList.add("opacity-100");
              featuresRef.current?.classList.add("opacity-0");
            } else {
              entry.target.classList.remove("opacity-100");
              featuresRef.current?.classList.remove("opacity-0");
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (featuresRef.current) {
      observer.observe(featuresRef.current);
    }
    if (pricingRef.current) {
      observer.observe(pricingRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <AnnouncementBanner />
      <SiteHeader />
      <div className="h-screen overflow-y-auto overflow-x-hidden">
        <div ref={introRef} className="transition-opacity duration-500">
          <IntroSection />
        </div>
        <div className="mt-24">
          <ProblemSection />
        </div>
        <div className="mt-28">
          <BentoGrid />
        </div>
        <Testimonials />
        <PartnersSection />
        <div
          ref={pricingRef}
          className="opacity-0 transition-opacity duration-500 mt-32"
        >
          <PricingSection />
        </div>
        <FAQSection />
        <CallToAction />
        <div className="mt-24">
          <Footer />
        </div>
      </div>
    </>
  );
}
