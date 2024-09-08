"use client";

import { PricingCard } from "@/components/PricingCard";
import { TypewriterEffect } from "@/components/TypewriterEffect";
import dynamic from "next/dynamic";

const FeatureWidget = dynamic(
  () => import("@/components/FeatureWidget").then((mod) => mod.FeatureWidget),
  {
    loading: () => <p>Loading...</p>,
  }
);

export default function HeroSection() {
  // TODO map & remove constants
  const features = [
    {
      title: "Market Headlines",
      subtitle:
        "The latest headlines brought to you in real-time along with added clarity through our sentiment analysis",
      alignRight: false,
    },
    {
      title: "Economic Calendar",
      subtitle:
        "Get an overview of upcoming events along with impact tags to easily distinguish what's most important. Stay ahead of the game with real time updates on actual, forecast, and previous data",
      alignRight: true,
    },
    {
      title: "Central Bank Events",
      subtitle:
        "Get a sense of the priority and sentiment of central bank events like speakers & even filter for the central banks that are most relevant to you",
      alignRight: false,
    },
    {
      title: "Latest News",
      subtitle:
        "Find a recap at a glance including sentiment analysis on the latest news, great for assessing what's impacting the market during any session",
      alignRight: true,
    },
    {
      title: "Data Charts",
      subtitle:
        "Find all the most significant data all in one place, whether you're looking for inflation data or CPI. Our dashboard is the one-stop place for everything you need",
      alignRight: false,
    },
  ];

  const pricingPlans = [
    {
      title: "Basic",
      price: "$95.00/mo",
      features: [
        "Real-time market headlines",
        "Basic economic calendar",
        "Limited news access",
      ],
    },
    {
      title: "Pro",
      price: "$125.00/mo",
      features: [
        "All Basic features",
        "Full economic calendar",
        "Central bank events",
        "Advanced news analysis",
        "Basic data charts",
      ],
      isPopular: true,
    },
    {
      title: "Enterprise",
      price: "Custom",
      features: [
        "All Pro features",
        "Custom data integration",
        "API access",
        "Dedicated support",
      ],
    },
  ];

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

      <section className="py-20 px-6 md:px-8">
        <h2 className="text-center text-4xl font-bold mb-12 text-white">
          Pricing Plans
        </h2>
        <div className="flex flex-wrap justify-center gap-8">
          {pricingPlans.map((plan, index) => (
            <PricingCard
              key={index}
              title={plan.title}
              price={plan.price}
              features={plan.features}
              isPopular={plan.isPopular}
            />
          ))}
        </div>
      </section>
    </>
  );
}
