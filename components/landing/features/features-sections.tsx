"use client";

import { TypewriterEffect } from "@/components/TypewriterEffect";
import dynamic from "next/dynamic";
import { features } from "./features-sections-constants";

const FeatureWidget = dynamic(
  () => import("@/components/FeatureWidget").then((mod) => mod.FeatureWidget),
  {
    loading: () => <p>Loading...</p>,
  }
);

export default function FeaturesSections() {
  return (
    <>
      <h2 className="text-center text-4xl font-bold mt-8 mb-8 text-white">
        <TypewriterEffect text="Your Edge in the Market" delay={200} />
      </h2>
      {features.map((feature, index) => (
        <FeatureWidget
          key={index}
          title={feature.title}
          subtitle={feature.subtitle}
          alignRight={feature.alignRight}
        />
      ))}
    </>
  );
}
