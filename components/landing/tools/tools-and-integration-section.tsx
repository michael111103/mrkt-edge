"use client";

import { AnimatedBeam } from "@/components/magicui/animated-beam";
import Image from "next/image";
import { useRef } from "react";

const ToolsAndIntegrationSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const mrktRef = useRef<HTMLDivElement>(null);
  const capitalHungryRef = useRef<HTMLDivElement>(null);
  const fxStreetRef = useRef<HTMLDivElement>(null);
  const reutersRef = useRef<HTMLDivElement>(null);

  return (
    <div className="py-24 sm:py-32 bg-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Powered by the Best in the Industry
        </h2>
        <p className="mt-6 text-center text-lg leading-8 text-gray-400 mx-60">
          From the latest AI models to the most robust data providers, we use
          the latest data from the best sources to power our dashboard and
          insights
        </p>
        <div
          ref={containerRef}
          className="mt-20 relative flex justify-between items-center h-[400px]"
        >
          {/* Data Sources to MRKT */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={capitalHungryRef}
            toRef={mrktRef}
            duration={3}
            delay={0}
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
          />
          {/* MRKT to User */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={mrktRef}
            toRef={userRef}
            duration={3}
            delay={3}
          />

          <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between py-8">
            <div
              ref={capitalHungryRef}
              className="w-16 h-16 bg-black rounded-full flex items-center justify-center overflow-hidden"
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
              ref={fxStreetRef}
              className="w-16 h-16 bg-black rounded-full flex items-center justify-center overflow-hidden"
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
            <div
              ref={reutersRef}
              className="w-16 h-16 bg-black rounded-full flex items-center justify-center overflow-hidden"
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
          </div>
          <div
            ref={mrktRef}
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-black border border-grey rounded-full flex items-center justify-center text-white font-bold z-10"
          >
            MRKT
          </div>
          <div
            ref={userRef}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center"
          >
            <svg
              className="w-10 h-10 text-white"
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolsAndIntegrationSection;
