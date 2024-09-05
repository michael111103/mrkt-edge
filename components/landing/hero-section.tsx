"use client";

import { BorderBeam } from "@/components/magicui/border-beam";
import { PricingCard } from "@/components/PricingCard";
import { Button } from "@/components/ui/button";
import { faInstagram, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ArrowRightIcon } from "@radix-ui/react-icons";
import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef } from "react";

const FeatureWidget = dynamic(
  () => import("@/components/FeatureWidget").then((mod) => mod.FeatureWidget),
  {
    loading: () => <p>Loading...</p>,
  }
);

export default function HeroSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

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
      <section
        id="hero"
        className="relative mx-auto mt-32 max-w-[80rem] px-6 text-center md:px-8"
      >
        <h1 className="bg-gradient-to-br dark:from-white from-black from-30% dark:to-white/40 to-black/40 bg-clip-text py-6 text-7xl font-medium leading-none tracking-tight text-transparent text-balance sm:text-6xl md:text-7xl lg:text-8xl translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          MRKT
        </h1>
        <p className="mb-8 text-2xl tracking-tight text-gray-400 md:text-2xl text-balance translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          Empowering trading decisions with AI and real-time data aggregation.
        </p>
        <a href="https://tally.so/r/nrlRgl" target="_blank">
          <Button className="translate-y-[-1rem] text-md p-5 animate-fade-in gap-1 rounded-lg text-black opacity-0 ease-in-out [--animation-delay:600ms]">
            <span>Join Waitlist</span>
            <ArrowRightIcon className="ml-1 size-4 transition-transform duration-300 ease-in-out group-hover:translate-x-1" />
          </Button>
        </a>
        <div className="space-x-8 transition-all mt-8 ease-in group gap-1 translate-y-[-1rem] animate-fade-in opacity-0">
          <a href="https://twitter.com/mrkt_ai" target="_blank">
            <FontAwesomeIcon
              icon={faXTwitter}
              size="3x"
              className="hover:scale-125"
            />
          </a>
          <a href="https://instagram.com/mrkt_ai" target="_blank">
            <FontAwesomeIcon
              icon={faInstagram}
              size="3x"
              className="hover:scale-125"
            />
          </a>
        </div>
        <div
          ref={ref}
          className="relative mt-[4rem] animate-fade-up opacity-0 [--animation-delay:400ms] [perspective:2000px] after:absolute after:inset-0 after:z-50 after:[background:linear-gradient(to_top,hsl(var(--background))_30%,transparent)]"
        >
          <div
            className={`rounded-xl border border-white/10 bg-white bg-opacity-[0.01] before:absolute before:bottom-1/2 before:left-0 before:top-0 before:h-full before:w-full before:opacity-0 before:[filter:blur(140px)] before:[background-image:linear-gradient(to_bottom,var(--color-one),var(--color-one),transparent_40%)] ${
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

            <img
              src="/dashboard.png"
              alt="Hero Image"
              className="hidden relative w-full h-full rounded-[inherit] border object-contain dark:block"
            />
            <img
              src="/hero-light.png"
              alt="Hero Image"
              className="block relative w-full h-full  rounded-[inherit] border object-contain dark:hidden"
            />
          </div>
        </div>
      </section>

      <h2 className="text-center text-4xl font-bold mt-8 mb-8 text-white">
        Your Edge in the Market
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
