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
      <div className="flex justify-center max-w-3xl mx-auto" ref={ref}>
        <div className="flex items-center gap-4 p-8 border border-gray-800 rounded-xl">
          <div className="w-1/2">
            <p className="text-sm text-gray-300">
              Have questions or need assistance? <br />
              ur support team is ready to help! <br />
              <span className="text-gray-500">
                We aim to respond to all inquiries within 24 hours.
              </span>
            </p>
          </div>

          <div className="w-1/2">
            <div className="flex items-center justify-center gap-2">
              <Mail className="w-4 h-4" />
              <a
                href="mailto:support@mrktedge.ai"
                className="text-white hover:text-violet-400 transition-colors"
              >
                support@mrktedge.ai
              </a>
            </div>

            <button
              onClick={() => window.open("mailto:support@mrktedge.ai", "_self")}
              className="mt-4 w-full  justify-center px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-lg hover:from-violet-500 hover:to-indigo-500  text-white font-medium  transition-colors duration-200 flex items-center gap-2"
            >
              Email Us
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
