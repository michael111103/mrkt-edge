"use client";

import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const PartnersSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const containerRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const mrktRef = useRef<HTMLDivElement>(null);
  const capitalHungryRef = useRef<HTMLDivElement>(null);
  const fxStreetRef = useRef<HTMLDivElement>(null);
  const reutersRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={sectionRef}
      className="py-24 sm:py-32"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      id="partners-section"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.h2
          className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          Powered By The Best In The Industry
        </motion.h2>
        <motion.p
          className="mt-6 text-center text-lg leading-8 text-gray-400 mx-auto max-w-3xl mb-40"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          From the latest AI models to the most robust data providers, we use
          the latest data from the best sources to power our dashboard and
          insights
        </motion.p>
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
              fromRef={fxStreetRef}
              toRef={mrktRef}
              duration={3}
              delay={1}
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
              <div
                ref={fxStreetRef}
                className="w-20 h-20 bg-black border-2 border-grey rounded-full flex items-center justify-center overflow-hidden"
              >
                <div className="relative w-full h-full">
                  <Image
                    src="/fx.jpg"
                    alt="FX Street"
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
      </div>
    </motion.div>
  );
};

export default PartnersSection;
