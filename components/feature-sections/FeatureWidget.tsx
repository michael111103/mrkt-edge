import { motion, useInView } from "framer-motion";
import { memo, useRef } from "react";
import { CentralBankEvents } from "./central-bank-events/CentralBankEvents";
import { DataCharts } from "./data-charts/DataCharts";
import { EconomicCalendar } from "./economic-calendar/EconomicCalendar";
import { ScrollingHeadlines } from "./headlines/ScrollingHeadlines";
import { LatestNews } from "./latest-news/LatestNews";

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
    <motion.section
      ref={ref}
      className="min-h-[80vh] my-5 flex items-center justify-center relative w-full px-6 md:px-8"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 w-full max-w-[90%] xl:max-w-[80%]">
        <motion.div
          className={`w-full lg:w-1/2 ${
            alignRight ? "lg:order-2" : "lg:order-1"
          }`}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <h2 className="text-5xl font-semibold mb-4 text-white">{title}</h2>
          <p className="text-lg text-gray-400">{subtitle}</p>
        </motion.div>
        <motion.div
          className={`w-full lg:w-1/2 ${
            alignRight ? "lg:order-1" : "lg:order-2"
          }`}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          {title === "Market Headlines" ? (
            <ScrollingHeadlines />
          ) : title === "Economic Calendar" ? (
            <EconomicCalendar />
          ) : title === "Central Bank Events" ? (
            <CentralBankEvents />
          ) : title === "Data Charts" ? (
            <DataCharts />
          ) : title === "Latest News" ? (
            <LatestNews />
          ) : null}
        </motion.div>
      </div>
    </motion.section>
  );
}
export const FeatureWidget = memo(FeatureWidgetBase);
