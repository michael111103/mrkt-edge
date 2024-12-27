import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { CalendarMock } from "../mocks/CalendarMock";
import { EventAnalysisMock } from "../mocks/EventAnalysisMock";
import { GlobalRatesMock } from "../mocks/GlobalRatesMock";
import { HeadlinesMock } from "../mocks/HeadlinesMock";
import { SessionVolumeMock } from "../mocks/SessionVolumeMock";
import HeadlineAnalysisMock from "../mocks/HeadlineAnalysisMock";
import Section from "./section";
import { DataPredictionList } from "../mocks/DataPredictionList";
import EconomicSummaryMock from "../mocks/EconomicSummaryMock";
import Marquee from "../magicui/marquee";

const FeatureTitle = ({
  children,
  description,
}: {
  children: React.ReactNode;
  description: string;
}) => (
  <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-[#111] from-60% via-[#111]/70 to-[#111]/20 z-10 transition-all duration-300">
    <h3 className="text-2xl font-medium text-white mb-1 tracking-tight group-hover:text-white/90">
      {children}
    </h3>
    <p className="text-sm text-gray-300 font-light leading-relaxed max-w-[90%] group-hover:text-white/75">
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column Stack - Takes up 2 columns */}
          <div className="lg:col-span-2 grid grid-rows-[1fr_1fr] gap-8 h-[900px]">
            {/* Headlines Section */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border-2 border-[#333] bg-black hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.1)_20%,rgba(17,17,17,0.7))] pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
              <FeatureTitle description="Real-time market headlines with AI-driven asset impact analysis.">
                Market Headlines
              </FeatureTitle>
              <div className="mt-20">
                <HeadlinesMock />
              </div>
            </motion.div>

            {/* Economic Calendar Section */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border-2 border-[#333] bg-black hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.1)_20%,rgba(17,17,17,0.7))] pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
              <FeatureTitle description="Every economic event analyzed by AI in real-time. Get instant insights on market impact and trading opportunities.">
                AI-Powered Economic Calendar
              </FeatureTitle>
              <div className="mt-32">
                <CalendarMock />
              </div>
            </motion.div>
          </div>

          {/* Right Column Stack */}
          <div className="flex flex-col gap-8">
            {/* Data Predictions Section */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border-2 border-[#333] bg-black hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] h-[435px] md:h-[435px] flex flex-col"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(17,17,17,0.2)_20%,rgba(17,17,17,0.7))] pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
              <FeatureTitle description="AI predictions with precise min/max expectations.">
                Predictions With Min/Max Expectations
              </FeatureTitle>
              <div className="flex-1 flex items-center mt-12 justify-center w-full px-2 sm:px-4 overflow-hidden">
                <DataPredictionList />
              </div>
            </motion.div>

            {/* Speech & Data Report Section */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border-2 border-[#333] bg-black hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] h-[435px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(17,17,17,0.2)_20%,rgba(17,17,17,0.7))] pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
              <FeatureTitle description="AI-generated summaries of key speeches and economic reports with market impact analysis.">
                Speech & Data Report Summaries
              </FeatureTitle>
              <div className="mt-32 relative flex gap-4 justify-center">
                <Marquee
                  vertical
                  pauseOnHover
                  className="[--duration:20s] [mask-image:linear-gradient(to_bottom,transparent_0%,#000_10%,#000_90%,transparent_100%)]"
                >
                  <div className="flex flex-col gap-6 py-4">
                    <EconomicSummaryMock
                      title="FOMC Key Points"
                      content={
                        <>
                          <span className="bg-yellow-500/40 px-1.5 py-0.5 rounded">
                            Mixed confidence & caution
                          </span>{" "}
                          in Fed's approach.{" "}
                          <span className="bg-yellow-500/40 px-1.5 py-0.5 rounded">
                            Firm 2% target commitment
                          </span>
                          .{" "}
                          <span className="bg-yellow-500/40 px-1.5 py-0.5 rounded">
                            Economic uncertainty persists
                          </span>{" "}
                          with more planned pauses in 2025.
                        </>
                      }
                    />
                    <EconomicSummaryMock
                      title="US CPI (Nov) Summary"
                      content={
                        <>
                          <span className="bg-yellow-500/40 px-1.5 py-0.5 rounded">
                            0.3% monthly
                          </span>{" "}
                          and{" "}
                          <span className="bg-yellow-500/40 px-1.5 py-0.5 rounded">
                            2.7% annual
                          </span>{" "}
                          inflation increase. Key changes in{" "}
                          <span className="bg-yellow-500/40 px-1.5 py-0.5 rounded">
                            food, energy, shelter
                          </span>{" "}
                          sectors impact policy outlook.
                        </>
                      }
                    />
                  </div>
                </Marquee>
                {/* <Marquee
                  vertical
                  direction="down"
                  pauseOnHover
                  className="[--duration:20s] [mask-image:linear-gradient(to_bottom,transparent_0%,#000_10%,#000_90%,transparent_100%)]"
                >
                  <div className="flex flex-col gap-6 py-4">
                    <EconomicSummaryMock
                      title="US CPI (Nov) Summary"
                      content={
                        <>
                          <span className="bg-yellow-500/40 px-1.5 py-0.5 rounded">
                            0.3% monthly
                          </span>{" "}
                          and{" "}
                          <span className="bg-yellow-500/40 px-1.5 py-0.5 rounded">
                            2.7% annual
                          </span>{" "}
                          inflation increase. Key changes in{" "}
                          <span className="bg-yellow-500/40 px-1.5 py-0.5 rounded">
                            food, energy, shelter
                          </span>{" "}
                          sectors impact policy outlook.
                        </>
                      }
                    />
                  </div>
                </Marquee> */}
              </div>
            </motion.div>
          </div>

          {/* Bottom Row */}
          <motion.div
            variants={itemVariants}
            className="group relative overflow-hidden rounded-3xl border-2 border-[#333] bg-[#111] hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] lg:col-span-2 h-[400px]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(17,17,17,0.2)_20%,rgba(17,17,17,0.6))] pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
            <FeatureTitle description="AI-driven pattern recognition across global markets, identifying opportunities others can't see.">
              Historical Data Trends
            </FeatureTitle>
            <div className="mt-24">
              <GlobalRatesMock />
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="group relative overflow-hidden rounded-3xl border-2 border-[#333] bg-[#111] hover:border-[#666] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] h-[400px]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(17,17,17,0.2)_20%,rgba(17,17,17,0.6))] pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
            <FeatureTitle description="Stay ahead of market moves with AI that predicts volatility spikes with 91% accuracy.">
              Forecasted Expected Volatility
            </FeatureTitle>
            <div className="mt-32">
              <SessionVolumeMock />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
};

export default BentoGrid;
