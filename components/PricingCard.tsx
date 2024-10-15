import { motion, useInView } from "framer-motion";
import { memo, useRef } from "react";

interface PricingCardProps {
  title: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

function PricingCardBase({
  title,
  price,
  features,
  isPopular = false,
}: PricingCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col w-full max-w-sm bg-white bg-opacity-5 backdrop-filter backdrop-blur-sm rounded-xl p-8 shadow-lg ${
        isPopular ? "border-2 border-purple-500" : ""
      }`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <h3 className="text-2xl font-semibold mb-4 text-white">{title}</h3>
      <p className="text-4xl font-bold mb-6 text-white">{price}</p>
      <ul className="text-gray-200 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="mb-2">
            ✓ {feature}
          </li>
        ))}
      </ul>
      <button className="mt-auto bg-purple-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors">
        Get Started
      </button>
      {isPopular && (
        <span className="absolute top-0 right-0 bg-purple-500 text-white py-1 px-3 rounded-bl-lg rounded-tr-xl text-sm">
          Popular
        </span>
      )}
    </motion.div>
  );
}

export const PricingCard = memo(PricingCardBase);
