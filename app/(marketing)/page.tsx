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
import SupportSection from "@/components/landing/support-section";
import { SiteHeader } from "@/components/site-header";
import Testimonials from "@/components/testimonials/testimonials";
import MagicBentoGrid from "@/components/landing/MagicBentoGrid";
import { EmailPopup } from "@/components/EmailPopup";
import FeatureShowcase from "@/components/landing/feature-showcase/FeatureShowcase";

import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";

if (typeof window !== "undefined") {
  // checks that we are client-side
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY as string, {
    api_host:
      process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    person_profiles: "identified_only", // or 'always' to create profiles for anonymous users as well
    loaded: (posthog) => {
      if (process.env.NODE_ENV === "development") posthog.debug(); // debug mode in development
    },
  });
}

export default function Page() {
  return (
    <>
      <EmailPopup />
      <PostHogProvider client={posthog}>
        <SiteHeader />
        <div className="h-screen overflow-y-auto overflow-x-hidden">
          <div className="pt-[16px]">
            <IntroSection />
          </div>
          <div className="mt-24">
            <ProblemSection />
          </div>

          <FeatureShowcase />
          <div className="-mt-80">
            <Testimonials />
          </div>
          {/* <PartnersSection /> */}
          <div className="mt-32">
            <PricingSection />
          </div>
          <FAQSection />
          <CallToAction />
          <div className="mt-24">
            <SupportSection />
          </div>
          <div className="mt-24">
            <Footer />
          </div>
        </div>
      </PostHogProvider>
    </>
  );
}
