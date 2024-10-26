import { motion, useInView } from "framer-motion";
import { memo, useRef } from "react";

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
      <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-[90%] xl:max-w-[80%]">
        <motion.div
          className={`w-full lg:w-1/2 ${
            alignRight ? "lg:order-2" : "lg:order-1"
          } flex justify-center`}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <div className="w-full lg:w-[60%]">
            <h2 className="text-5xl font-semibold mb-4 text-white">{title}</h2>
            <p className="text-lg text-gray-400">{subtitle}</p>
          </div>
        </motion.div>
        <motion.div
          className={`w-full lg:w-1/2 ${
            alignRight ? "lg:order-1" : "lg:order-2"
          } flex justify-center items-center`}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          {title === "Market Headlines" ? (
            <img
              src="/headlines.png"
              alt="Market Headlines"
              className="hidden dark:block w-[80vw] h-[80vh] [perspective:2000px] lg:w-[60vw] lg:h-[60vh] object-contain"
            />
          ) : title === "AI Insights" ? (
            <img
              src="/insights.png"
              alt="AI Insights"
              className="hidden dark:block w-[80vh] h-[80vh] lg:w-[60vw] lg:h-[60vh] object-contain"
            />
          ) : title === "Economic Calendar" ? (
            <img
              src="/calendar.png"
              alt="Economic Calendar"
              className="hidden dark:block w-[80vw] h-[80vh] lg:w-[60vw] lg:h-[60vh] object-contain"
            />
          ) : title === "Central Bank Events" ? (
            <img
              src="/centralbanks.png"
              alt="Central Bank Events"
              className="hidden dark:block w-[80vh] h-[80vh] lg:w-[60vw] lg:h-[60vh] object-contain"
            />
          ) : title === "Data Charts" ? (
            <img
              src="/global_central_banks.png"
              alt="Data Charts"
              className="hidden dark:block w-[80vh] h-[80vh] lg:w-[60vw] lg:h-[60vh] object-contain"
            />
          ) : title === "Volatility Data" ? (
            <img
              src="/volatility.png"
              alt="volume and volatility data"
              className="hidden dark:block w-[80vh] h-[80vh] lg:w-[60vw] lg:h-[60vh] object-contain"
            />
          ) : null}
        </motion.div>
      </div>
    </motion.section>
  );
}
export const FeatureWidget = memo(FeatureWidgetBase);
