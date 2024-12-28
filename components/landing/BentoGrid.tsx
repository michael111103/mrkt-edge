import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { CalendarMock } from "../mocks/CalendarMock";
import { GlobalRatesMock } from "../mocks/GlobalRatesMock";
import { HeadlinesMock } from "../mocks/HeadlinesMock";
import { SessionVolumeMock } from "../mocks/SessionVolumeMock";
import HeadlineAnalysisMock from "../mocks/HeadlineAnalysisMock";
import Section from "./section";
import { DataPredictionList } from "../mocks/DataPredictionList";
import EconomicSummaryMock from "../mocks/EconomicSummaryMock";
import Marquee from "../magicui/marquee";
import EventAnalysisMock from "../mocks/EventAnalysisMock";
import DataPredictionMock from "../mocks/DataPredictionMock";
import MarketImpactMock from "../mocks/MarketImpactMock";

const FeatureTitle = ({
  children,
  description,
}: {
  children: React.ReactNode;
  description: string;
}) => (
  <div className="absolute top-0 left-0 right-0 p-8 bg-gradient-to-b from-[#000000] from-0% via-[#000000]/80 to-transparent z-10 transition-all duration-300">
    <h3 className="text-2xl font-medium text-white tracking-tight group-hover:text-white/90">
      {children}
    </h3>
    <p className="text-md text-gray-300 font-light leading-relaxed max-w-[90%] group-hover:text-white/75">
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
      id="features"
      title="Features"
      subtitle="Institutional-Grade Trading Intelligence."
    >
      <motion.div
        ref={gridRef}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
        className="mx-auto max-w-7xl px-4 mt-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">
          {/* First Row */}
          <div className="lg:col-span-4">
            {/* Headlines Section - Takes up 2/3 of the row */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border border-[#333] bg-[#111] hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] h-[435px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.8))] pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
              <FeatureTitle description="Real-time market headlines with AI-driven asset impact analysis.">
                Market Headlines
              </FeatureTitle>
              <div className="mt-20">
                <HeadlinesMock />
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-2">
            {/* Data Predictions Section */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border border-[#333] bg-[#111] hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] h-[435px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.8))] pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
              <FeatureTitle description="AI predictions with precise min/max expectations.">
                Predictions With Min/Max Expectations
              </FeatureTitle>
              <div className="flex-1 flex items-center mt-64 justify-center w-full px-2 sm:px-4 overflow-hidden">
                <DataPredictionList />
              </div>
            </motion.div>
          </div>

          {/* Second Row */}
          <div className="lg:col-span-2">
            {/* Speech & Data Report Section */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border border-[#333] bg-[#111] hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] h-[435px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.8))] pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
              <FeatureTitle description="AI summaries of key speeches and reports with market impact.">
                Instant Summaries of Events
              </FeatureTitle>
              <div className="mt-32 relative flex gap-4 justify-center [perspective:300px]">
                <Marquee
                  vertical
                  pauseOnHover
                  className="mt-8 justify-center overflow-hidden [--duration:30s] [--gap:1.5rem]"
                >
                  <div className="flex flex-col gap-6">
                    <img
                      src="/marquee_powell_speech.png"
                      alt="Powell Speech Analysis"
                      className="w-[280px] rounded-xl border border-neutral-800 hover:border-neutral-700 transition-colors"
                    />
                    <img
                      src="/marquee_cpi_report.png"
                      alt="CPI Report Analysis"
                      className="w-[280px] rounded-xl border border-neutral-800 hover:border-neutral-700 transition-colors"
                    />
                  </div>
                </Marquee>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-4">
            {/* Economic Calendar Section */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border-2 border-[#333] bg-black hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] h-[435px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.1)_20%,rgba(17,17,17,0.7))] pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
              <FeatureTitle description="Every economic event analyzed by AI in real-time. Get instant insights on market impact and trading opportunities.">
                AI-Powered Economic Calendar
              </FeatureTitle>
              <div className="mt-32 relative">
                {/* Calendar in normal flow */}
                <div className="relative z-10 mt-[280px] xs:mt-36 sm:mt-36 px-6">
                  <img
                    src="/ai_calendar.png"
                    alt="AI Calendar"
                    className="w-full h-auto rounded-xl border border-[#333] shadow-lg
                             transition-all duration-300 ease-out
                             hover:scale-[1.02] hover:border-violet-500/50 
                             hover:shadow-[0_0_30px_rgba(139,92,246,0.25)]"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Row */}
          <div className="lg:col-span-4">
            {/* Historical Data Trends - Takes up 2/3 of the row */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border-2 border-[#333] bg-[#111] hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] h-[400px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(17,17,17,0.2)_20%,rgba(17,17,17,0.6))] pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
              <FeatureTitle description="Providing analysis ahead of every economic event, so you can position yourself ahead of the curve.">
                AI Analysis & Breakdowns
              </FeatureTitle>
              <div className="mt-32">
                <div className="flex justify-center items-center px-6 relative h-[300px]">
                  <img
                    src="/eu_info.png"
                    alt="EU Information Analysis"
                    className="absolute w-[300px] rounded-xl border border-neutral-800 
                    hover:border-violet-500/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)]
                    transition-all duration-300 hover:scale-[1.02] hover:z-10
                    transform -rotate-6 translate-x-[-160px]"
                  />
                  <img
                    src="/eu_analysis.png"
                    alt="EU Data Analysis"
                    className="absolute w-[300px] rounded-xl border border-neutral-800 
                    hover:border-violet-500/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)]
                    transition-all duration-300 hover:scale-[1.02] hover:z-10
                    z-[1]"
                  />
                  <img
                    src="/eu_data.png"
                    alt="EU Market Impact"
                    className="absolute w-[300px] rounded-xl border border-neutral-800 
                    hover:border-violet-500/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)]
                    transition-all duration-300 hover:scale-[1.02] hover:z-10
                    transform rotate-12 translate-x-[180px] translate-y-[-20px]"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-2">
            {/* Forecasted Volatility - Takes up 1/3 of the row */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border-2 border-[#333] bg-[#111] hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] h-[400px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(17,17,17,0.2)_20%,rgba(17,17,17,0.6))] pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
              <FeatureTitle description="Get instant market impact analysis when key events happen.">
                Market Impact
              </FeatureTitle>
              <div className="mt-32">
                <MarketImpactMock />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};

export default BentoGrid;
