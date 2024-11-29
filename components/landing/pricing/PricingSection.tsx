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
      "Real-Time Market Headlines",
      "AI-Powered Financial Insights",
      "Volume & Volatility Alerts",
      "AI-Powered Economic Calendar",
      "Real-Time Market Data Access",
    ],
  },
  {
    name: (
      <div className="flex items-center gap-3 min-h-[44px]">
        <span className="text-white text-lg font-bold">PRO</span>
        <span className="text-white font-semibold bg-green-500/70 px-2 py-2 rounded-lg">
          Capital Hungry Members Discount
        </span>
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
      title="Choose Your Plan"
      subtitle="Simple, Transparent Pricing"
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
          className="mt-5 flex items-center justify-center space-x-2"
        >
          <span
            className={`font-bold ${!isYearly ? "" : "text-muted-foreground"}`}
          >
            Monthly
          </span>
          <Switch checked={isYearly} onCheckedChange={setIsYearly} />
          <span
            className={`font-bold ${isYearly ? "" : "text-muted-foreground"}`}
          >
            Yearly
          </span>
        </motion.div>
        <div className="mx-auto grid gap-6 px-10 py-8 lg:grid-cols-2">
          {pricingOptions.map((option, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="flex flex-col shadow-none">
                <CardHeader>
                  <CardTitle>{option.name}</CardTitle>
                  <p className="text-muted-foreground">{option.description}</p>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="text-3xl font-bold">
                    {isYearly ? option.yearlyPrice : option.price}
                    <span className="text-sm font-medium text-muted-foreground">
                      {isYearly ? "/year" : "/month"}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {option.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <Check className="mr-2 h-4 w-4 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    onClick={() => {
                      const isCapitalHungry =
                        option.name.props.children[1] !== undefined;
                      const route = isCapitalHungry
                        ? "/capital-hungry"
                        : "/dashboard";
                      const planType = isYearly ? "annual" : "monthly";
                      window.location.href = `https://app.mrktedge.ai/${route}?plan=${planType}`;
                    }}
                  >
                    Choose Plan
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
