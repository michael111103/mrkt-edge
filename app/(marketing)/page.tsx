"use client";

import Footer from "@/components/Footer";
import { CallToAction } from "@/components/landing/call-to-action";
import FAQSection from "@/components/landing/faq-section";
import IntroSection from "@/components/landing/intro-section";
import PricingSection from "@/components/landing/pricing/PricingSection";
import ProblemSection from "@/components/landing/problem-section";
import SupportSection from "@/components/landing/support-section";
import { SiteHeader } from "@/components/site-header";
import Testimonials from "@/components/testimonials/testimonials";
import FeatureShowcase from "@/components/landing/feature-showcase/FeatureShowcase";
import { PressSection } from "@/components/landing/press-section";

import posthog from "posthog-js";
import { PostHogProvider, useFeatureFlagVariantKey } from "posthog-js/react";
import LandingV2 from "./landing-v2/landingv2";
import { useEffect, useState } from "react";
import { Suspense } from "react";
import { EmailPopup } from "@/components/EmailPopup";

if (typeof window !== "undefined") {
  // checks that we are client-side
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY as string, {
    api_host:
      process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    person_profiles: "identified_only", // or 'always' to create profiles for anonymous users as well
    loaded: (posthog) => {
      if (process.env.NODE_ENV === "development") posthog.debug(); // debug mode in development
    },
    persistence: "localStorage+cookie",
    cross_subdomain_cookie: true, // enable tracking across subdomains
    secure_cookie: true,
    capture_pageview: true,
  });
}

function useFeatureFlagWithFallback(key: string, fallback: string = "control") {
  const variant = useFeatureFlagVariantKey(key);
  const [finalVariant, setFinalVariant] = useState<string | undefined>(
    variant as string | undefined
  );

  useEffect(() => {
    if (variant !== undefined) {
      setFinalVariant(variant as string | undefined);
      return;
    }

    const timeout = setTimeout(() => {
      if (variant === undefined) {
        console.warn(
          `[PostHog] Feature flag '${key}' missing. Falling back to '${fallback}'`
        );
        setFinalVariant(fallback);
      }
    }, 1000); // 1 second timeout

    return () => clearTimeout(timeout);
  }, [variant, key, fallback]);

  return finalVariant;
}

if (process.env.NODE_ENV === "development") {
  posthog.featureFlags.override({
    homepage_variant: "v1", // or 'v1', etc.
  });
}
export default function Page() {
  const homepageVariant = useFeatureFlagWithFallback("homepage_variant", "v2");
  useEffect(() => {
    posthog.register({ homepage_variant: homepageVariant });
    posthog.capture("homepage_viewed", { variant: homepageVariant });
  }, []);

  if (homepageVariant === undefined) {
    return null;
  }
  return (
    <>
      <PostHogProvider client={posthog}>
        {homepageVariant === "v2" ? (
          <LandingV2 />
        ) : (
          <>
            <SiteHeader />
            <Suspense fallback={null}>
              <EmailPopup />
            </Suspense>
            <div className="h-screen overflow-y-auto overflow-x-hidden">
              <div className="pt-[78px]">
                <IntroSection />
              </div>
              <div className="mt-24">
                <PressSection />
              </div>
              <div className="mt-24">
                <ProblemSection />
              </div>

              <FeatureShowcase />
              <div className="-mt-72">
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
          </>
        )}
      </PostHogProvider>
    </>
  );
}
