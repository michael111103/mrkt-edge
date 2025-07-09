import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardDescription,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useState } from "react";
import Section from "@/components/landing/section";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn, redirectToAuth } from "@/lib/utils";
import posthog from "posthog-js";
const pricingOptions = [
  {
    name: (
      <div className="flex items-center gap-2 min-h-[44px]">
        <span className="text-white text-lg font-bold">PRO</span>
      </div>
    ),
    price: "$49.99",
    yearlyPrice: "$499.99",
    description:
      "Access real-time market data and AI-powered insights to make smarter financial decisions.",
    features: [
      "Personalized AI-Powered Marktet Analysis",
      "Real-Time Market Sentiment",
      "Live Market Headlines & News",
      "AI-Enhanced Economic Calendar",
      "Global Market Dashboards",
      "Advanced Stock Research Tools",
    ],
  },
];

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
  const [isYearly, setIsYearly] = useState(true);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  useEffect(() => {
    if (isInView) {
      posthog.capture("pricing_section_viewed", {
        isYearly,
        variant: posthog.get_property("homepage_variant"),
      });
    }
  }, [isInView, isYearly]);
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
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-center mb-6">
            <div className="ml-16 inline-flex items-center rounded-full border border-zinc-800 bg-black px-2 py-1">
              <span
                className={`px-2 py-1 text-sm font-medium transition-colors ${
                  !isYearly ? "text-white" : "text-zinc-500"
                }`}
              >
                Monthly
              </span>
              <Switch
                checked={isYearly}
                onCheckedChange={setIsYearly}
                className={cn(
                  "mx-1",
                  "data-[state=checked]:bg-green-500",
                  "data-[state=unchecked]:bg-zinc-700"
                )}
              />
              <span
                className={`px-2 py-1 text-sm font-medium transition-colors ${
                  isYearly ? "text-white" : "text-zinc-500"
                }`}
              >
                Annual
              </span>
            </div>

            {/* Always rendered for consistent layout */}
            <span
              className={cn(
                "inline-flex items-center rounded-full bg-green-500/20 px-2 py-1 text-xs font-medium text-green-500 transition-opacity duration-300",
                "sm:ml-2", // margin-left on small screens and up
                "ml-0 mx-auto sm:mx-0", // center on mobile, left on sm+
                isYearly ? "opacity-100 visible" : "opacity-0 invisible"
              )}
              style={{ display: "block" }}
            >
              Save 17%
            </span>
          </div>
        </motion.div>

        <div className="mx-auto w-full sm:w-[390px] sm:min-w-[400px] max-w-lg px-4">
          {pricingOptions.map((option, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="w-full flex h-full flex-col shadow-xl border border-zinc-800 hover:border-cyan-500/30 transition-all duration-300 bg-[#0a0a0a] backdrop-blur-sm hover:shadow-2xl hover:shadow-cyan-500/10 rounded-xl overflow-hidden mb-6">
                <div className="bg-gradient-to-r from-cyan-500/10 to-violet-500/10 py-2 text-center">
                  <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                    Premium Plan
                  </span>
                </div>

                <CardHeader className="text-center pt-4 pb-2 px-4">
                  {/* Optional description here */}
                </CardHeader>

                <CardContent className="space-y-4 px-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center">
                      <span className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                        {isYearly ? "$41.67" : option.price}
                      </span>
                      <span className="text-zinc-300 ml-1 text-base">
                        /month
                      </span>
                    </div>

                    {/* Always rendered — height consistency maintained */}
                    <p
                      className={cn(
                        "text-sm text-zinc-300 mt-1 font-medium min-h-[1.25rem] transition-opacity duration-300",
                        isYearly ? "opacity-100 visible" : "opacity-0 invisible"
                      )}
                    >
                      Billed annually ({option.yearlyPrice}/year)
                    </p>
                  </div>

                  <div className="border-t border-zinc-800/30 pt-4">
                    <ul className="space-y-4">
                      {option.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-start group"
                        >
                          <div className="h-5 w-5 rounded-full bg-cyan-400/10 flex items-center justify-center mr-2 group-hover:bg-cyan-500/20 transition-colors duration-200 mt-0.5">
                            <Check className="h-3 w-3 text-green-500 shrink-0" />
                          </div>
                          <span className="text-zinc-200 text-sm group-hover:text-white transition-colors duration-200">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>

                <CardFooter className="px-4 pb-6 pt-6">
                  <GradientButton
                    onClick={() => {
                      redirectToAuth({
                        cta: "pricing_cta",
                        plan: isYearly ? "annual" : "monthly",
                      });
                    }}
                    className="bg-gradient-to-r from-cyan-500 to-violet-500 hover:from-cyan-600 hover:to-violet-600 rounded-lg py-3 text-sm"
                  >
                    Access MRKT now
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
