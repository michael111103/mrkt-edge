"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { BorderBeam } from "../magicui/border-beam";
import Particles from "../magicui/particles";
import { Sparkles, Info } from "lucide-react";
import DataPredictionMock from "../mocks/DataPredictionMock";
import EconomicSummaryMock from "../mocks/EconomicSummaryMock";
import { MrktBrain } from "../MrktBrain";

const IntroSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const handleScrollToPricing = () => {
    const pricingSection = document.getElementById("pricing");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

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
          className="relative mx-auto mt-32 max-w-[85rem] px-6 text-center md:px-8"
        >
          {/* Brain icon container with decorative elements */}
          <div className="mb-8 flex items-center justify-center">
            {/* Left line */}

            {/* Brain icon with glow effect */}
            <div className="relative mx-4">
              <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl " />
              <div className="relative rounded-full bg-gradient-to-b from-blue-500/10 to-purple-500/10 p-4 backdrop-blur-sm border border-blue-500/20">
                <MrktBrain
                  variant="icon"
                  className="!bg-transparent !border-0 [&>svg]:w-12 [&>svg]:h-12 [&>svg]:text-blue-400"
                />
              </div>
            </div>

            {/* Right line */}
          </div>

          <h1 className="mt-12 bg-gradient-to-br dark:from-white from-black from-30% dark:to-white/40 to-black/40 bg-clip-text pb-6 text-4xl font-medium leading-none tracking-tight text-transparent text-balance xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            Actionable AI Insights for{" "}
            <span className="mt-12 bg-gradient-to-r from-violet-700 via-blue-600 to-violet-700 dark:from-violet-500 dark:via-blue-400 dark:to-violet-500 bg-clip-text text-transparent">
              Superior Trading and Investing
            </span>
          </h1>
          {/* <h3 className="text-xl text-balance text-muted-foreground mb-6 max-w-[50rem] mx-auto">
            Empowering retail traders to make smarter decisions with AI-powered
            macroeconomic and fundamental analysis.
          </h3>
          <button
            onClick={() => window.open("https://app.mrktedge.ai", "_blank")}
            className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 transition-transform hover:scale-105"
          >
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E4B3FF_0%,#8B5CF6_50%,#E4B3FF_100%)]" />
            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-1 text-lg font-medium text-white backdrop-blur-3xl transition-colors hover:from-violet-500 hover:to-indigo-500">
              Get AI Market Analysis ✨
            </span>
          </button> */}

          <div
            ref={ref}
            className="relative mt-[4rem] animate-fade-up opacity-0 [--animation-delay:400ms] [perspective:2000px] after:absolute after:inset-0 after:z-50 after:[background:linear-gradient(to_top,rgba(0,0,0,0.75),transparent_70%)]"
          >
            <div
              className={`rounded-xl border border-white/20 bg-white bg-opacity-[0.01] before:absolute before:bottom-1/2 before:left-0 before:top-0 before:h-full before:w-full before:opacity-0 before:[filter:blur(140px)] before:[background-image:linear-gradient(to_bottom,var(--color-one),var(--color-one),transparent_80%)] ${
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
                  src="/dashboard_jan_2025.png"
                  alt="Hero Image"
                  className="hidden relative w-full h-full rounded-lg border object-contain dark:block"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default IntroSection;
