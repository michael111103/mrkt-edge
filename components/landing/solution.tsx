"use client";

import Section from "@/components/landing/section";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Safari from "../ui/safari";
import FlickeringGrid from "../ui/flickering-grid";
import Ripple from "../ui/ripple";

const features = [
  {
    title: "Live Market Headlines",
    description:
      "Tailor our AI services to your specific needs with flexible customization options, allowing you to get the most out of our platform.",
    className:
      "flex-row order-1 md:col-span-2 row-span-1 md:row-span-1 flex-row xl:order-none transition-all duration-500 ease-out",
    content: (
      <>
        <Safari
          src={`/market_headlines.png`}
          url="https://acme.ai"
          className="-mb-32 mt-4 max-h-64 w-full px-4 select-none drop-shadow-[0_0_28px_rgba(0,0,0,.1)] group-hover:translate-y-[-10px] transition-all duration-300"
        />
      </>
    ),
  },
  {
    title: "AI Insights for Economic Events",
    description:
      "Tailor our AI services to your specific needs with flexible customization options, allowing you to get the most out of our platform.",
    className:
      "flex-row order-1 md:col-span-1 xl:order-none transition-all duration-500 ease-out",
    content: (
      <>
        <img
          src="/economic_data.png"
          className="w-full border-1 border-gray-900/50 rounded-lg"
        />
      </>
    ),
  },
  {
    title: "Live Market Headlines",
    description:
      "Tailor our AI services to your specific needs with flexible customization options, allowing you to get the most out of our platform.",
    className:
      "flex-row order-4 md:col-span-2  md:flex-row xl:order-none transition-all duration-500 ease-out",
    content: (
      <>
        <Safari
          src={`/market_headlines.png`}
          url="https://acme.ai"
          className="-mb-32 mt-4 max-h-64 w-full px-4 select-none drop-shadow-[0_0_28px_rgba(0,0,0,.1)] group-hover:translate-y-[-10px] transition-all duration-300"
        />
      </>
    ),
  },
];

export default function SolutionSection() {
  return (
    <Section
      title="Solution"
      subtitle="Empower Your Business with AI Workflows"
      description="Generic AI tools won't suffice. Our platform is purpose-built to provide exceptional AI-driven solutions for your unique business needs."
      className="bg-black"
    >
      <div className="mx-auto mt-16 grid max-w-sm grid-cols-1 gap-6 text-gray-500 md:max-w-3xl md:grid-cols-2 xl:grid-rows-2 md:grid-rows-2 xl:max-w-6xl xl:auto-rows-fr xl:grid-cols-3">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className={cn(
              "group relative items-start overflow-hidden bg-black border-[#333] border p-6 rounded-2xl",
              feature.className
            )}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              type: "spring",
              stiffness: 100,
              damping: 30,
              delay: index * 0.1,
            }}
            viewport={{ once: true }}
          >
            <div>
              <h3 className="font-semibold mb-2 text-primary">
                {feature.title}
              </h3>
              <p className="text-foreground">{feature.description}</p>
            </div>
            {feature.content}
            <div className="absolute bottom-0 left-0 h-32 w-full bg-gradient-to-t from-neutral-50 dark:from-neutral-900 pointer-events-none"></div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
