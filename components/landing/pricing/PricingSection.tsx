import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import Section from "../section";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const pricingOptions = [
  {
    name: (
      <div className="flex items-center gap-2 h-11">
        <span className="text-white text-lg font-bold">PRO</span>
      </div>
    ),
    price: "$49.99",
    yearlyPrice: "$499.99",
    description:
      "Access real-time market data and AI-powered insights to make smarter financial decisions.",
    features: [
      "Real-Time Market Headlines",
      "AI-Powered Financial Insights",
      "Volume & Volatility Alerts",
      "AI-Powered Economic Calendar",
      "Real-Time Market Data Access",
    ],
  },
  {
    name: (
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
        <span className="text-white text-lg font-bold">PRO</span>
        <div className="relative group">
          <span className="text-white text-sm sm:text-base font-semibold bg-green-500/70 px-2 py-1.5 rounded-md whitespace-nowrap">
            Capital Hungry Members Discount
          </span>
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-[280px] sm:w-72 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
            <div className="relative">
              <div className="bg-black border border-zinc-800 rounded-lg p-3 text-sm text-zinc-300 shadow-xl backdrop-blur-sm">
                We have partnered with{" "}
                <a
                  href="https://www.capitalhungry.com"
                  target="_blank"
                  className="text-violet-400 hover:text-violet-300 transition-colors"
                >
                  Capital Hungry
                </a>
                , an industry leader in market research education, to provide
                their members an exclusive discount
                <div className="absolute w-3 h-3 bg-black border-r border-b border-zinc-800 transform rotate-45 left-1/2 -translate-x-1/2 -bottom-1.5"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    price: "$24.99",
    yearlyPrice: "$249.99",
    description:
      "Get the same powerful financial intelligence tools at a special rate for Capital Hungry members.",
    features: [
      "Real-Time Market Headlines",
      "AI-Powered Financial Insights",
      "Volume & Volatility Alerts",
      "AI-Powered Economic Calendar",
      "Real-Time Market Data Access",
    ],
  },
];

const ShinyButton = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "relative inline-flex overflow-hidden rounded-full p-[1px]",
        className
      )}
    >
      <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#06b6d4_0%,#818cf8_50%,#06b6d4_100%)]" />
      <div className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950/90 px-3 py-1 text-xs font-medium text-white backdrop-blur-3xl">
        {children}
      </div>
    </div>
  );
};

const GradientButton = ({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative w-full rounded-lg",
        "overflow-hidden px-4 py-2.5",
        "bg-gradient-to-r from-cyan-500 via-violet-500 to-cyan-500",
        "bg-[length:200%_auto]",
        "text-sm font-semibold text-white",
        "transition-all duration-300",
        "hover:bg-right-bottom",
        "hover:shadow-[0_0_20px_2px_rgba(6,182,212,0.3)]",
        "active:scale-[0.98]",
        className
      )}
    >
      <div className="relative flex items-center justify-center gap-2">
        <span className="transition-transform duration-300 group-hover:translate-x-[-2px]">
          {children}
        </span>
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </div>
    </button>
  );
};

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <Section
      id="pricing"
      title="Choose Your Plan"
      subtitle="Institutional-Grade Data, Retail-Friendly Pricing"
      className="bg-black"
    >
      <motion.div
        ref={sectionRef}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
        className="container mx-auto max-w-5xl"
      >
        <motion.div
          variants={itemVariants}
          className="mt-5 flex items-center justify-center"
        >
          <div className="inline-flex items-center justify-center rounded-full border border-zinc-800 bg-black">
            <span
              className={`px-4 py-2 font-bold ${
                !isYearly ? "" : "text-muted-foreground"
              }`}
            >
              Monthly
            </span>
            <Switch checked={isYearly} onCheckedChange={setIsYearly} />
            <span
              className={`px-4 py-2 font-bold ${
                isYearly ? "" : "text-muted-foreground"
              }`}
            >
              Yearly
            </span>
            <ShinyButton className="mr-2">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                2 months free
              </span>
            </ShinyButton>
          </div>
        </motion.div>
        <div className="mx-auto grid gap-6 px-10 py-8 lg:grid-cols-2">
          {pricingOptions.map((option, index) => (
            <motion.div key={index} variants={itemVariants} className="h-full">
              <Card className="flex h-full flex-col shadow-none border-zinc-800/50 hover:border-zinc-700/50 transition-all duration-300 bg-[#0A0A0A] backdrop-blur-sm hover:shadow-lg hover:shadow-cyan-950/10">
                <CardHeader>
                  <CardTitle className="min-h-[44px]">{option.name}</CardTitle>
                  <p className="text-zinc-400 min-h-[48px] group-hover:text-zinc-300 transition-colors duration-300">
                    {option.description}
                  </p>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="text-3xl font-bold text-white/90 transition-colors duration-300 group-hover:text-white">
                    {isYearly && !option.name.props.children[1]
                      ? option.yearlyPrice.replace(" USD", "")
                      : option.price.replace(" USD", "")}
                    <span className="text-sm font-medium text-zinc-500 ml-1">
                      USD
                    </span>
                    <span className="text-sm font-medium text-zinc-500">
                      {isYearly && !option.name.props.children[1]
                        ? "/year"
                        : "/month"}
                    </span>
                    {isYearly && option.name.props.children[1] && (
                      <div className="text-sm font-medium text-violet-400 mt-1">
                        Monthly billing only
                      </div>
                    )}
                  </div>
                  <ul className="mt-4 space-y-2">
                    {option.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center text-zinc-400 group-hover:text-zinc-300 transition-colors duration-300"
                      >
                        <Check className="mr-2 h-4 w-4 text-cyan-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="mt-auto">
                  <GradientButton
                    onClick={() => {
                      const isCapitalHungry =
                        option.name.props.children[1] !== undefined;
                      const route = isCapitalHungry
                        ? "/capital-hungry"
                        : "/dashboard";
                      const planType = isCapitalHungry
                        ? "monthly"
                        : isYearly
                        ? "annual"
                        : "monthly";
                      window.location.href = `https://app.mrktedge.ai/${route}?plan=${planType}`;
                    }}
                  >
                    Choose Plan
                  </GradientButton>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
