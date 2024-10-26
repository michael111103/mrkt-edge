import { FeaturesCard } from "@/components/FeaturesCard";
import { PricingCard } from "@/components/PricingCard";
import { featuresList } from "./PricingConstants";

export default function PricingSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-black via-zinc-900 to-black">
      <div className="container mx-auto px-4">
        <h2 className="text-5xl font-bold text-center mb-24 text-white">
          Pricing Plans
        </h2>
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-16 mb-16">
          <PricingCard
            title="Monthly Plan"
            price="$75.00"
            description="A flexible plan on a monthly basis, see if it's the right fit for you"
          />
          <PricingCard
            title="Yearly Plan"
            price="$750.00"
            description="A more affordable plan on a yearly basis, see if it's the right fit for you"
            isPopular={true}
            isYearly={true}
          />
        </div>
        <div className="flex justify-center">
          <FeaturesCard features={featuresList} />
        </div>
      </div>
    </section>
  );
}
