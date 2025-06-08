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
      <div className="max-w-3xl mx-auto text-center" ref={ref}>
        <div className="flex flex-col items-center gap-6 p-8">
          <div className="w-16 h-16 bg-gradient-to-br from-violet-600/20 to-indigo-600/20 rounded-xl flex items-center justify-center border border-violet-500/20">
            <Mail className="w-8 h-8 text-violet-500" />
          </div>
          <p className="text-lg text-zinc-300">
            Have questions or need assistance? Our support team is ready to
            help!
          </p>
          <div className="flex items-center gap-2">
            <span className="text-zinc-400">Email:</span>
            <a
              href="mailto:support@mrktedge.ai"
              className="text-lg font-medium text-white hover:text-violet-400 transition-colors"
            >
              support@mrktedge.ai
            </a>
          </div>
          <p className="text-sm text-zinc-500">
            We aim to respond to all inquiries within 24 hours.
          </p>
        </div>
      </div>
    </Section>
  );
}
