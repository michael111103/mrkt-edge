import { motion, useInView } from "framer-motion";
import { memo, useRef } from "react";

interface FeatureWidgetProps {
  title: string;
  subtitle: string;
  alignRight: boolean;
}

function FeatureWidgetBase({
  title,
  subtitle,
  alignRight,
}: FeatureWidgetProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const gradients = [
    "from-blue-500 to-purple-600",
    "from-green-500 to-blue-600",
    "from-purple-500 to-pink-600",
    "from-yellow-500 to-red-600",
  ];

  const randomGradient =
    gradients[Math.floor(Math.random() * gradients.length)];

  return (
    <section
      ref={ref}
      className="py-20 flex items-center justify-center relative mx-auto w-full px-6 md:px-8"
    >
      <motion.div
        className={`flex flex-col ${
          alignRight ? "md:flex-row-reverse" : "md:flex-row"
        } items-center justify-between gap-8 w-full max-w-[80%] bg-white bg-opacity-5 backdrop-filter backdrop-blur-sm rounded-xl p-8 shadow-lg`}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="md:w-1/2">
          <h2 className="text-3xl font-semibold mb-4 text-white">{title}</h2>
          <p className="text-lg text-gray-200">{subtitle}</p>
        </div>
        <div className="md:w-1/2">
          <div
            className={`relative w-full aspect-video bg-gradient-to-br ${randomGradient} rounded-lg shadow-lg flex items-center justify-center overflow-hidden`}
          >
            <span className="text-white text-xl font-semibold relative z-10 p-6 text-center">
              {
                "These will be replaced with a small video snippet of each feature that will animate as the user scrolls"
              }
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export const FeatureWidget = memo(FeatureWidgetBase);
