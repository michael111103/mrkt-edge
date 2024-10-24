import { FeaturesCard } from "@/components/FeaturesCard";
import { PricingCard } from "@/components/PricingCard";
import { featuresList, pricingPlans } from "./PricingConstants";

export default function PricingSection() {
  return (
    <section className="px-6 md:px-8" id="pricing-section">
      <h2 className="text-center text-4xl font-bold mb-40 text-white">
        Unlock The Next Step In Your Trading Journey
      </h2>
      <div className="flex justify-center gap-24 mb-20">
        {pricingPlans.map((plan, index) => (
          <PricingCard
            key={index}
            tag={plan.tag}
            price={plan.price}
            description={plan.description}
          />
        ))}
      </div>
      <div className="flex justify-center">
        <FeaturesCard features={featuresList} />
      </div>
    </section>
  );
}
