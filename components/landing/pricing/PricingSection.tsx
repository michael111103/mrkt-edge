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

const pricingOptions = [
  {
    name: (
      <div className="flex items-center gap-2 min-h-[44px]">
        <span className="text-primary text-lg font-bold">PRO</span>
      </div>
    ),
    price: "$79.00",
    yearlyPrice: "$799.00",
    description:
      "Access real-time market data and AI-powered insights to make smarter financial decisions.",
    features: [
      "Real-Time Market Headlines",
      "AI-Powered Financial Insights",
      "Volume & Volatility Alerts",
      "AI-Powered Economic Caledar",
      "Real-Time Market Data Access",
    ],
  },
  {
    name: (
      <div className="flex items-center gap-3 min-h-[44px]">
        <span className="text-primary text-lg font-bold">PRO</span>
        <span className="text-primary font-semibold bg-green-500/50 px-2 py-2 rounded-lg">
          Capital Hungry Members Discount
        </span>
      </div>
    ),
    price: "$39.99",
    yearlyPrice: "$399.99",
    description:
      "Get the same powerful financial intelligence tools at a special rate for Capital Hungry members.",
    features: [
      "Real-Time Market Headlines",
      "AI-Powered Financial Insights",
      "Volume & Volatility Alerts",
      "AI-Powered Economic Caledar",
      "Real-Time Market Data Access",
    ],
    extraBenefits: "Everything in free plan, plus",
  },
];

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing">
      <div className="container mx-auto max-w-5xl py-10">
        <div className="mx-auto space-y-4 py-6 text-center">
          <h4 className="mx-auto mb-2 max-w-3xl text-balance text-[42px] font-medium tracking-tighter">
            Simple pricing for everyone.
          </h4>
        </div>
        <p className="mt-6 text-center text-xl leading-8 text-muted-foreground">
          Choose an <strong>affordable plan</strong> that&apos;s packed with the
          best features for engaging your audience, creating customer loyalty,
          and driving sales.
        </p>
        <div className="mt-5 flex items-center justify-center space-x-2">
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
        </div>
        <div className="mx-auto grid gap-6 px-10 py-8 lg:grid-cols-2">
          {pricingOptions.map((option, index) => (
            <Card key={index} className="flex flex-col shadow-none">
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
                {option.extraBenefits && (
                  <p className="mt-4 text-sm text-muted-foreground">
                    {option.extraBenefits}
                  </p>
                )}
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
                    window.location.href = `http://localhost:5173${route}?plan=${planType}`;
                  }}
                >
                  Choose Plan
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
