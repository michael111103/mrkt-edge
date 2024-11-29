"use client";

import { PlayCircleIcon } from "@heroicons/react/24/solid";
import { useInView } from "framer-motion";
import { ChevronRight, Lock, Unlock } from "lucide-react";
import { useRef, useState } from "react";
import { BorderBeam } from "../magicui/border-beam";
import Particles from "../magicui/particles";
import { Button } from "../ui/button";
import AnimatedGradientText from "../ui/animated-gradient-text";
import { cn } from "@/lib/utils";
import { RainbowButton } from "../ui/rainbow-button";

const IntroSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      <div className="relative">
        <Particles
          className="absolute inset-0 -z-10"
          quantity={100}
          staticity={30}
          color="#ffffff"
        />
        <section
          id="hero"
          className="relative mx-auto mt-32 max-w-[80rem] px-6 text-center md:px-8"
        >
          <h1 className="bg-gradient-to-br dark:from-white from-black from-30% dark:to-white/40 to-black/40 bg-clip-text pb-6 text-3xl font-medium leading-none tracking-tight text-transparent text-balance xs:text-3xl sm:text-3xl md:text-5xl lg:text-6xl translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            Master Global Markets with AI Insights and Real-Time Data
          </h1>
          <h3 className="text-xl text-balance text-muted-foreground mb-6 max-w-[50rem] mx-auto">
            Empowering retail traders to make smarter decisions with AI-powered
            macroeconomic and fundamental analysis.
          </h3>
          <RainbowButton className="text-lg font-semibold">
            Get MRKT now
          </RainbowButton>
          <div
            ref={ref}
            className="relative mt-[4rem] animate-fade-up opacity-0 [--animation-delay:400ms] [perspective:2000px] after:absolute after:inset-0 after:z-50 after:[background:linear-gradient(to_top,black,transparent)]"
          >
            <div
              className={`rounded-xl border border-white/ bg-white bg-opacity-[0.01] before:absolute before:bottom-1/2 before:left-0 before:top-0 before:h-full before:w-full before:opacity-0 before:[filter:blur(140px)] before:[background-image:linear-gradient(to_bottom,var(--color-one),var(--color-one),transparent_70%)] ${
                inView ? "before:animate-image-glow" : ""
              }`}
            >
              <BorderBeam
                size={200}
                duration={12}
                delay={11}
                colorFrom="var(--color-one)"
                colorTo="var(--color-two)"
              />
              <div className="relative">
                <img
                  src="/dashboard_pre_launch2.png"
                  alt="Hero Image"
                  className="hidden relative w-full h-full rounded-lg border object-contain dark:block"
                />
                <img
                  src="/hero-light.png"
                  alt="Hero Image"
                  className="block relative w-full h-full rounded-[inherit] border object-contain dark:hidden"
                />
                {/* <div className="absolute inset-0 flex items-center justify-center">
                  <PlayCircleIcon className="w-16 h-16 text-white opacity-80 hover:opacity-100 transition-opacity cursor-pointer" />
                </div> */}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default IntroSection;
