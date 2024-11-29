"use client";

import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import Section from "../section";

const PartnersSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const containerRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const mrktRef = useRef<HTMLDivElement>(null);
  const capitalHungryRef = useRef<HTMLDivElement>(null);
  const reutersRef = useRef<HTMLDivElement>(null);

  return (
    <Section
      title="Our Partners"
      subtitle="Powered By The Best In The Industry"
      description="Our proprietary AI models combined with premium data providers deliver institutional-grade market intelligence with sub-millisecond latency. Get actionable insights faster than the competition."
      className="bg-black"
    >
      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        id="partners-section"
        className="mt-20"
      >
        <motion.div
          className="mt-20 flex justify-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
        >
          <div
            ref={containerRef}
            className="relative flex justify-between items-center h-[400px] w-[75%]"
          >
            {/* Data Sources to MRKT */}
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={capitalHungryRef}
              toRef={mrktRef}
              duration={3}
              delay={0}
              curvature={25}
            />
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={reutersRef}
              toRef={mrktRef}
              duration={3}
              delay={2}
              curvature={-25}
            />
            {/* MRKT to User */}
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={mrktRef}
              toRef={userRef}
              duration={3}
              delay={3}
            />

            <motion.div
              className="absolute left-0 top-0 bottom-0 flex flex-col justify-between py-8"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
            >
              <div
                ref={capitalHungryRef}
                className="w-20 h-20 bg-black border-2 border-grey rounded-full flex items-center justify-center overflow-hidden"
              >
                <div className="relative w-full h-full">
                  <Image
                    src="/capitalHungry.jpg"
                    alt="Capital Hungry"
                    layout="fill"
                    objectFit="cover"
                    className="rounded-full"
                  />
                </div>
              </div>
              <div
                ref={reutersRef}
                className="w-20 h-20 bg-black border-2 border-grey rounded-full flex items-center justify-center p-2 overflow-hidden"
              >
                <div className="relative w-full h-full">
                  <Image
                    src="/reuters.jpg"
                    alt="Reuters"
                    layout="fill"
                    objectFit="cover"
                    className="rounded-full"
                  />
                </div>
              </div>
            </motion.div>
            <motion.div
              ref={mrktRef}
              className="absolute left-1/2 top-1/3.5 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-black border border-grey rounded-full flex items-center justify-center text-white font-bold z-10"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
            >
              <span className="font-poppins font-medium">MRKT</span>
            </motion.div>
            <motion.div
              ref={userRef}
              className="absolute right-0 top-1/2.5 transform -translate-y-1/2 w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: "easeOut", delay: 1.2 }}
            >
              <svg
                className="w-8 h-8 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                  clipRule="evenodd"
                />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default PartnersSection;
