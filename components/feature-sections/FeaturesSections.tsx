"use client";

import { features } from "@/components/landing/features/FeaturesSectionConstants";
import { FeatureWidget } from "./FeatureWidget";

export default function FeaturesSections() {
  return (
    <div id="features-section">
      {/* Need to move this to FeatureWidget.tsx */}
      <div className="text-5xl font-medium text-center text-white mb-5 mt-40">
        {`Discover Our Features Suite`}
      </div>
      <div className="text-m font-regular text-center text-gray-400">
        {`Crafted based on years of experience and feedback.`}
      </div>
      <div className="text-m font-regular text-center text-gray-400 mb-60">
        {`We've gone through years of iteration to find the best tools so you
        don't have to. For traders, by traders.`}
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
