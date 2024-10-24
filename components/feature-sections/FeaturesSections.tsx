"use client";

import { features } from "@/components/landing/features/FeaturesSectionConstants";
import { FeatureWidget } from "./FeatureWidget";

export default function FeaturesSections() {
  return (
    <div id="features-section">
      {/* Need to move this to FeatureWidget.tsx */}
      <div className="text-5xl font-bold text-center text-white mb-40 mt-40">
        Discover Our Features Suite
      </div>
      {features.map((feature, index) => (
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
