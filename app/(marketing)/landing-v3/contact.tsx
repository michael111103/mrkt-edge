import { Mail } from "lucide-react";
import Section from "@/components/landing/section";
import { useRef } from "react";
import { useEffect } from "react";
import { useInView } from "framer-motion";
import posthog from "posthog-js";

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      posthog.capture("contact_section_viewed", {
        once: true,
        variant: posthog.get_property("homepage_variant"),
      });
    }
  }, [isInView]);
  return (
    <Section
      id="Contact"
      title="Contact"
      subtitle="Have more questions?"
      className="bg-black"
    >
      <div className="flex max-w-3xl mx-auto text-left" ref={ref}>
        <div className="flex flex-col items-center gap-4 p-8 bg-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold text-white">Contact Us</h3>
          <p className="text-sm text-gray-400">
            Have questions or need assistance? Our support team is ready to
            help!
          </p>
          <a
            href="mailto:support@mrktedge.ai"
            className="text-white hover:text-violet-400 transition-colors"
          >
            support@mrktedge.ai
          </a>
        </div>
      </div>
    </Section>
  );
}
