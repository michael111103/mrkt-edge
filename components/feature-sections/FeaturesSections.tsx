"use client";

import { features } from "@/components/landing/features/FeaturesSectionConstants";
import { MarketHeadlinesSection } from "../landing/features/market-headlines/MarketHeadlinesSection";
import { FeatureWidget } from "./FeatureWidget";

export default function FeaturesSections() {
  return (
    <div>
      {/* Need to move this to FeatureWidget.tsx */}
      <div className="text-5xl font-bold text-center text-white mb-4 mt-80">
        Discover Our Features Suite{" "}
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
