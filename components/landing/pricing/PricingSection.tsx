import { PricingCard } from "@/components/PricingCard";
import { pricingPlans } from "./PricingConstants";

export default function PricingSection() {
  return (
    <section className="py-20 px-6 md:px-8">
      <h2 className="text-center text-4xl font-bold mb-40 text-white">
        Unlock the Next Step in Your Trading Journey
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
  );
}
