import Section from "@/components/landing/section";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpenCheck, Zap, Sparkles } from "lucide-react";
import BlurFade from "@/components/ui/blur-fade";
import { useRef } from "react";
import { useEffect } from "react";
import { useInView } from "framer-motion";
import posthog from "posthog-js";

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      posthog.capture("features_section_viewed", {
        once: true,
        variant: posthog.get_property("homepage_variant"),
      });
    }
  }, [isInView]);
  return (
    <Section
      title="Features"
      subtitle={
        <div className="text-center mx-auto w-[60%]">
          One stop shop{" "}
          <span className="text-purple-500"> for full market coverage</span>{" "}
          with MRKT AI insights
        </div>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mt-8 sm:mt-12"></div>
    </Section>
  );
}
