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
        <div className="text-center mx-auto sm:w-[60%]">
          One stop shop{" "}
          <span className="text-purple-500"> for full market coverage</span>{" "}
          with MRKT AI insights
        </div>
      }
    >
      <img
        src="/features/features.png"
        alt="Hero Image"
        className="w-full h-auto"
      />
    </Section>
  );
}
