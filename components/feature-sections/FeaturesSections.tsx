"use client";

import AnimatedGridPattern from "@/components/magicui/animated-grid-pattern";
import { TypewriterEffect } from "@/components/TypewriterEffect";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";
import { DataSourceSection } from "../landing/features/data-source-section/DataSourceSection";
import { features } from "../landing/features/FeaturesSectionConstants";
import { MarketHeadlinesSection } from "../landing/features/market-headlines/MarketHeadlinesSection";

const FeatureWidget = dynamic(
  () =>
    import("../feature-sections/FeatureWidget").then(
      (mod) => mod.FeatureWidget
    ),
  {
    loading: () => <p>Loading...</p>,
  }
);

export default function FeaturesSections() {
  return (
    <div className="...">
      <div className="relative flex h-[500px] w-full items-center justify-center overflow-hidden rounded-lg border bg-background p-20 md:shadow-xl">
        <p className="z-10 whitespace-pre-wrap text-center text-5xl font-medium tracking-tighter text-black dark:text-white">
          <TypewriterEffect text="Your Edge in the Market" delay={150} />
        </p>
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />
      </div>
      <div className="flex justify-center items-center h-[50vh]">
        <DataSourceSection />
      </div>
      <MarketHeadlinesSection />
      {features
        .filter((feature) => feature.title !== "Market Headlines")
        .map((feature, index) => (
          <FeatureWidget
            key={index}
            title={feature.title}
            subtitle={feature.subtitle}
            alignRight={feature.alignRight}
          />
        ))}
    </div>
  );
}
