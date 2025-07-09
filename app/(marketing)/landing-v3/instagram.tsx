import Section from "@/components/landing/section";

import { useRef } from "react";
import { useEffect } from "react";
import { useInView } from "framer-motion";
import posthog from "posthog-js";

export default function InstagramSection() {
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
      title="Instagram"
      subtitle={
        <div className="text-center mx-auto w-[60%]">
          One stop shop{" "}
          <span className="text-purple-500"> for full market coverage</span>{" "}
          with MRKT AI insights
        </div>
      }
    ></Section>
  );
}
