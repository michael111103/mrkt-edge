import { ScrollingHeadlines } from "@/components/feature-sections/headlines/ScrollingHeadlines";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function DataChartsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      className="min-h-[80vh] my-8 flex items-center justify-center relative w-full px-6 md:px-8"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="flex flex-col items-center w-full max-w-[90%] xl:max-w-[80%]">
        <motion.div
          className="w-full text-center mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <h2 className="text-5xl font-semibold mb-4 text-white">
            Market Headlines
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            The latest headlines brought to you in real-time along with added
            clarity through our sentiment analysis
          </p>
        </motion.div>
        <motion.div
          className="w-full overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          <ScrollingHeadlines />
        </motion.div>
      </div>
    </motion.section>
  );
}
