import { motion, useInView } from "framer-motion";
import posthog from "posthog-js";
import { memo, useEffect, useRef } from "react";

interface PricingCardProps {
  title: string;
  price: string;
  description: string;
  isPopular?: boolean;
  isYearly?: boolean;
}

function PricingCardBase({
  title,
  price,
  description,
  isPopular = false,
  isYearly = false,
}: PricingCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      posthog.capture("pricing_card_viewed", {
        title,
        price,
        isPopular,
        isYearly,
        variant: posthog.get_property("homepage_variant"),
      });
    }
  }, [isInView, title, price, isPopular, isYearly]);

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col w-full max-w-sm h-[500px] rounded-3xl p-8 relative ${
        isPopular
          ? "bg-black/80 text-white backdrop-blur-lg"
          : "bg-white/10 text-white backdrop-blur-md"
      } border border-white/20 shadow-xl`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {isYearly && (
        <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-regular px-4 py-2 rounded-tr-3xl rounded-bl-lg">
          15% OFF
        </div>
      )}
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <div className="w-full h-px bg-white/20 mb-6"></div>
      <p className="text-4xl font-bold mb-2">
        {price}
        <span className="text-lg font-normal">
          / {isYearly ? "year" : "month"}
        </span>
      </p>
      <p className="mb-8 text-white/70">{description}</p>
      <div className="flex-grow"></div>
      <div className="w-full h-px bg-white/20 mb-6"></div>
      <button
        onClick={() => {
          posthog.capture("pricing_cta_clicked", {
            variant: posthog.get_property("homepage_variant"),
          });
          if (isYearly) {
            window.location.href =
              "http://localhost:5173/dashboard?plan=annual";
          } else {
            window.location.href =
              "http://localhost:5173/dashboard?plan=monthly";
          }
        }}
        className={`w-full py-3 px-6 rounded-full font-semibold transition-colors ${
          isPopular
            ? "bg-green-400 text-black hover:bg-green-300"
            : "bg-white/20 text-white hover:bg-white/30"
        }`}
      >
        Start now
      </button>
    </motion.div>
  );
}

export const PricingCard = memo(PricingCardBase);
