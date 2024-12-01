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
  const reutersRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={sectionRef}
      className="py-8 sm:py-16"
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
          className="mt-6 text-center text-lg leading-8 text-gray-400 mx-auto max-w-3xl mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          From the latest AI models, to the most robust data providers, we want
          to provide you with the most modern data from the best sources.
        </motion.p>
        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
        >
          <div
            ref={containerRef}
            className="relative flex justify-between items-center w-[75%]"
          >
            {/* Desktop View with Beams */}
            <div className="hidden md:block">
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={capitalHungryRef}
                toRef={mrktRef}
                duration={3}
                delay={0}
                curvature={20}
              />
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={reutersRef}
                toRef={mrktRef}
                duration={3}
                delay={2}
                curvature={-20}
              />
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={mrktRef}
                toRef={userRef}
                duration={3}
                delay={3}
              />
            </div>

            {/* Source Icons */}
            <motion.div
              className="flex flex-row md:flex-col justify-center gap-24 md:gap-0 md:justify-between md:absolute md:left-0 md:top-0 md:bottom-0 md:py-8 w-full md:w-auto px-16 md:px-0"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
            >
              <div className="flex flex-col items-center">
                <div
                  ref={capitalHungryRef}
                  className="w-24 h-24 md:w-20 md:h-20 bg-black border-2 border-grey rounded-full flex items-center justify-center overflow-hidden"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src="/capitalHungry.jpg"
                      alt="Capital Hungry"
                      layout="fill"
                      objectFit="contain"
                      className="rounded-full scale-100"
                    />
                  </div>
                </div>
                <span className="mt-3 text-white text-sm md:hidden font-semibold text-center">
                  Capital Hungry
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div
                  ref={reutersRef}
                  className="w-24 h-24 md:w-20 md:h-20 bg-black border-2 border-grey rounded-full flex items-center justify-center overflow-hidden"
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
                <span className="mt-3 text-white text-sm md:hidden font-semibold text-center">
                  Thomson Reuters
                </span>
              </div>
            </motion.div>

            {/* Desktop Only Components*/}
            <motion.div
              ref={mrktRef}
              className="hidden md:flex absolute left-1/2 top-1/3.5 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-black border border-grey rounded-full items-center justify-center text-white font-bold z-10"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
            >
              <span className="font-poppins font-medium">MRKT</span>
            </motion.div>
            <motion.div
              ref={userRef}
              className="hidden md:flex absolute right-0 top-1/2.5 transform -translate-y-1/2 w-20 h-20 bg-purple-500 rounded-full items-center justify-center"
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
