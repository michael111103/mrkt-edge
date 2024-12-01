"use client";

import Footer from "@/components/Footer";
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

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="h-screen overflow-y-auto overflow-x-hidden">
        <div className="pt-[64px]">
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
        <div className="mt-32">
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
