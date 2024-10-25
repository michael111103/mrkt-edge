import { motion, useInView } from "framer-motion";
import { memo, useRef } from "react";

interface FeaturesCardProps {
  features: string[];
}

function FeaturesCardBase({ features }: FeaturesCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="flex flex-col w-full max-w-4xl backdrop-filter backdrop-blur-sm rounded-xl shadow-lg"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <h2 className="text-2xl font-bold mb-12 mt-14 text-white text-center items-center">
        One Step Away From
      </h2>
      <ul className="grid md:grid-cols-2 gap-x-40 gap-y-3 justify-items-center px-12 pb-12">
        {features.map((feature, index) => (
          <li
            key={index}
            className="text-xl flex text-gray-300 w-full max-w-xs pl-10"
          >
            <span className="text-purple-500 mr-4 flex-shrink-0">✓</span>
            <span className="flex-grow">{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export const FeaturesCard = memo(FeaturesCardBase);
