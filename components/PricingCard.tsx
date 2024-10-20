import { motion, useInView } from "framer-motion";
import { memo, useRef } from "react";

interface PricingCardProps {
  price: string;
  tag: String;
  description: string;
}

function PricingCardBase({ price, tag, description }: PricingCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col w-full max-w-sm backdrop-filter backdrop-blur-sm rounded-xl p-8 shadow-lg`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <p className="text-4xl font-bold text-white">
        <span className="text-2xl align-top">$</span>
        {price.replace("$", "")}
      </p>
      {/* <ul className="text-gray-200 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="mb-2">
            ✓ {feature}
          </li>
        ))}
      </ul> */}
      <text className="pt-3 pb-10 text-gray-400">{description}</text>
      <button className="mt-auto bg-purple-500 text-white font-semibold py-2 rounded-lg hover:bg-gray-800 transition-colors">
        Get Started
      </button>
      <span className="absolute top-0 right-0 bg-purple-500 text-white text-bold py-1 px-3 rounded-bl-lg rounded-tr-xl text-sm">
        {tag}
      </span>
    </motion.div>
  );
}

export const PricingCard = memo(PricingCardBase);
