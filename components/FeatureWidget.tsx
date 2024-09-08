import { motion, useInView } from "framer-motion";
import { memo, useRef } from "react";
import { EconomicCalendar } from "./feature-sections/economic-calendar/EconomicCalendar";
import { ScrollingHeadlines } from "./feature-sections/ScrollingHeadlines";

interface FeatureWidgetProps {
  title: string;
  subtitle: string;
  alignRight: boolean;
}

function FeatureWidgetBase({
  title,
  subtitle,
  alignRight,
}: FeatureWidgetProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-20 flex items-center justify-center relative mx-auto w-full px-6 md:px-8"
    >
      <div className="relative group w-full max-w-[90%] xl:max-w-[80%]">
        <div className="absolute -inset-0.5 bg-white rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-border-beam"></div>
        <motion.div
          className="relative flex flex-col lg:flex-row items-center justify-between gap-8 w-full bg-gray-900 backdrop-filter backdrop-blur-sm rounded-xl p-8 shadow-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div
            className={`w-full lg:w-1/2 ${
              alignRight ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <h2 className="text-3xl font-semibold mb-4 text-white">{title}</h2>
            <p className="text-lg text-gray-200">{subtitle}</p>
          </div>
          <div
            className={`w-full lg:w-1/2 ${
              alignRight ? "lg:order-1" : "lg:order-2"
            }`}
          >
            {title === "Market Headlines" ? (
              <ScrollingHeadlines />
            ) : title === "Economic Calendar" ? (
              <EconomicCalendar />
            ) : (
              <div className="relative w-full aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg flex items-center justify-center overflow-hidden">
                <span className="text-white text-xl font-semibold relative z-10 p-6 text-center">
                  {
                    "These will be replaced with a small video snippet of each feature that will animate as the user scrolls"
                  }
                </span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export const FeatureWidget = memo(FeatureWidgetBase);
