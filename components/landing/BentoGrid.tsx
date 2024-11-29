import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { CalendarMock } from "../mocks/CalendarMock";
import { EventAnalysisMock } from "../mocks/EventAnalysisMock";
import { GlobalRatesMock } from "../mocks/GlobalRatesMock";
import { HeadlinesMock } from "../mocks/HeadlinesMock";
import { SessionVolumeMock } from "../mocks/SessionVolumeMock";
import Section from "./section";

const FeatureTitle = ({
  children,
  description,
}: {
  children: React.ReactNode;
  description: string;
}) => (
  <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-[#000000] from-0% via-[#000000]/90 via-65% to-transparent z-10 transition-all duration-300 after:absolute after:inset-0 after:bg-gradient-to-t after:from-transparent after:to-[#000]/90 after:-z-10">
    <h3 className="text-2xl font-medium text-white mb-1 tracking-tight group-hover:text-white/90 drop-shadow-[0_0_8px_rgba(255,255,255,0.25)]">
      {children}
    </h3>
    <p className="text-md text-gray-300 font-light leading-relaxed max-w-[80%] group-hover:text-white/75 drop-shadow-[0_0_3px_rgba(255,255,255,0.15)]">
      {description}
    </p>
  </div>
);

const BentoGrid = () => {
  const gridRef = useRef(null);
  const isInView = useInView(gridRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <Section
      title="Solution"
      subtitle="Institutional-Grade Trading Intelligence."
    >
      <motion.div
        ref={gridRef}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
        className="mx-auto max-w-7xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
          {/* Left Column Stack - Takes up 2 columns */}
          <div className="md:col-span-2 grid grid-rows-[1fr_1fr] gap-6 h-[800px]">
            {/* Headlines Section */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border border-[#333] bg-[#111] hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/50 to-transparent group-hover:opacity-0 transition-all duration-500" />
              <FeatureTitle
                description="AI-curated market intelligence and breaking news, analyzed in real-time for maximum trading advantage."
                // Alternative options:
                // "Our AI scans 1000+ sources to deliver market-moving news before it impacts your trades."
                // "Predictive news analytics powered by AI, giving you the trading edge others miss."
              >
                Market Headlines
              </FeatureTitle>
              <div className="mt-6">
                <HeadlinesMock />
              </div>
            </motion.div>

            {/* Economic Calendar Section */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border border-[#333] bg-[#111] hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/50 to-transparent group-hover:opacity-0 transition-all duration-500" />
              <FeatureTitle
                description="Smart economic calendar that predicts potential market impact using advanced AI analysis."
                // Alternative options:
                // "Smart economic calendar that predicts market impact using advanced AI analysis."
                // "Never miss a trading opportunity with AI-driven event alerts and impact predictions."
              >
                Custom Economic Calendar
              </FeatureTitle>
              <CalendarMock />
            </motion.div>
          </div>

          {/* Event Analysis Section - Takes up 1 column */}
          <motion.div
            variants={itemVariants}
            className="group relative overflow-hidden rounded-3xl border border-[#333] bg-[#111] hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] h-[800px]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/50 to-transparent group-hover:opacity-0 transition-all duration-500" />
            <FeatureTitle
              description="Transform complex economic data into profitable trading insights with our advanced AI analysis."
              // Alternative options:
              // "Our AI processes 10M+ data points to give you actionable trading recommendations."
              // "Get institutional-grade market analysis powered by next-gen AI technology."
            >
              AI Economic Data Insights
            </FeatureTitle>
            <EventAnalysisMock />
          </motion.div>

          {/* Bottom Row - Split between Global Rates and Session Volume */}
          <motion.div
            variants={itemVariants}
            className="group relative overflow-hidden rounded-3xl border border-[#333] bg-[#111] hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] md:col-span-2"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/50 to-transparent group-hover:opacity-0 transition-all duration-500" />
            <FeatureTitle
              description="AI-driven pattern recognition across global markets, identifying opportunities others can't see."
              // Alternative options:
              // "Predict rate movements with 87% accuracy using our proprietary AI algorithms."
              // "Real-time AI analysis of global monetary policies and their market impact."
            >
              Historical Data Trends
            </FeatureTitle>
            <GlobalRatesMock />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="group relative overflow-hidden rounded-3xl border border-[#333] bg-[#111] hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/50 to-transparent group-hover:opacity-0 transition-all duration-500" />
            <FeatureTitle
              description="Stay ahead of market moves with AI that predicts volatility spikes with 91% accuracy."
              // Alternative options:
              // "AI-powered volatility forecasting that helps you optimize entry and exit points."
              // "Maximize your profit potential with AI-predicted market volatility trends."
            >
              Forecasted Expected Volatility
            </FeatureTitle>
            <SessionVolumeMock />
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
};

export default BentoGrid;
