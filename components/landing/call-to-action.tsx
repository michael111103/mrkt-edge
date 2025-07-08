"use client";

import { buttonVariants } from "@/components/ui/button";
import { cn, redirectToAuth } from "@/lib/utils";
import { Marquee } from "@/components/magicui/marquee";
import { motion, useAnimation, useInView } from "framer-motion";
import {
  BarChart2,
  Brain,
  ChevronRight,
  LineChart,
  TrendingUp,
  CandlestickChart,
  PieChart,
  DollarSign,
  AreaChart,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import posthog from "posthog-js";

const tiles = [
  {
    icon: <CandlestickChart className="size-full" />,
    bg: (
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 opacity-70 blur-[20px] filter"></div>
    ),
  },
  {
    icon: <BarChart2 className="size-full" />,
    bg: (
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 opacity-70 blur-[20px] filter"></div>
    ),
  },
  {
    icon: <LineChart className="size-full" />,
    bg: (
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600 opacity-70 blur-[20px] filter"></div>
    ),
  },
  {
    icon: <TrendingUp className="size-full" />,
    bg: (
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-violet-400 via-indigo-500 to-violet-600 opacity-70 blur-[20px] filter"></div>
    ),
  },
  {
    icon: <PieChart className="size-full" />,
    bg: (
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 opacity-70 blur-[20px] filter"></div>
    ),
  },
  {
    icon: <AreaChart className="size-full" />,
    bg: (
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 opacity-70 blur-[20px] filter"></div>
    ),
  },
];

const shuffleArray = (array: any[]) => {
  let currentIndex = array.length,
    randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }
  return array;
};

const Card = (card: { icon: JSX.Element; bg: JSX.Element }) => {
  const id = useId();
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        transition: { delay: Math.random() * 2, ease: "easeOut", duration: 1 },
      });
    }
  }, [controls, inView]);

  return (
    <motion.div
      key={id}
      ref={ref}
      initial={{ opacity: 0 }}
      animate={controls}
      className={cn(
        "relative size-20 cursor-pointer overflow-hidden rounded-2xl border p-4",
        "bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
        "transform-gpu dark:bg-transparent dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]"
      )}
    >
      {card.icon}
      {card.bg}
    </motion.div>
  );
};

export function CallToAction() {
  const [randomTiles1, setRandomTiles1] = useState<typeof tiles>([]);
  const [randomTiles2, setRandomTiles2] = useState<typeof tiles>([]);
  const [randomTiles3, setRandomTiles3] = useState<typeof tiles>([]);
  const [randomTiles4, setRandomTiles4] = useState<typeof tiles>([]);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (typeof window !== "undefined") {
      setRandomTiles1(shuffleArray([...tiles]));
      setRandomTiles2(shuffleArray([...tiles]));
      setRandomTiles3(shuffleArray([...tiles]));
      setRandomTiles4(shuffleArray([...tiles]));
    }
  }, []);

  useEffect(() => {
    if (isInView) {
      posthog.capture("call_to_action_viewed", {
        once: true,
        variant: posthog.get_property("homepage_variant"),
      });
    }
  }, [isInView]);

  return (
    <section id="cta">
      <div className="py-14" ref={ref}>
        <div className="container flex w-full flex-col items-center justify-center p-4">
          <div className="relative flex w-full max-w-[1000px] flex-col items-center justify-center overflow-hidden rounded-[2rem] border">
            <Marquee
              reverse
              className="-delay-[200ms] [--duration:20s]"
              repeat={4}
            >
              {randomTiles1.map((review, idx) => (
                <Card key={idx} {...review} />
              ))}
            </Marquee>
            <Marquee reverse className="[--duration:30s]" repeat={4}>
              {randomTiles2.map((review, idx) => (
                <Card key={idx} {...review} />
              ))}
            </Marquee>
            <Marquee
              reverse
              className="-delay-[200ms] [--duration:20s]"
              repeat={4}
            >
              {randomTiles3.map((review, idx) => (
                <Card key={idx} {...review} />
              ))}
            </Marquee>
            <Marquee reverse className="[--duration:30s]" repeat={4}>
              {randomTiles4.map((review, idx) => (
                <Card key={idx} {...review} />
              ))}
            </Marquee>
            <div className="absolute z-10">
              <div className="mx-auto size-24 rounded-[2rem] border bg-white/10 p-3 shadow-2xl backdrop-blur-md dark:bg-black/10 lg:size-32">
                <Brain className="mx-auto size-16 text-black dark:text-white lg:size-24" />
              </div>
              <div className="z-10 flex flex-col items-center text-center text-primary">
                <h1 className="text-3xl font-bold lg:text-4xl">
                  Elevate Your Trading Today
                </h1>
                <p className="mt-2">
                  Get institutional-grade market analysis at your fingertips
                </p>
                <button
                  onClick={() => redirectToAuth({ cta: "footer_cta" })}
                  className={cn(
                    "inline-flex items-center justify-center px-8 py-3 mt-6 text-lg font-medium text-white transition-all duration-300",
                    "bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 hover:from-violet-500 hover:via-indigo-500 hover:to-violet-500",
                    "rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02]",
                    "border border-white/10 backdrop-blur-sm",
                    "group relative overflow-hidden",
                    // Shine effect
                    "before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite]",
                    "before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent"
                  )}
                >
                  Unlock Market Intelligence
                  <ChevronRight className="ml-2 size-5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                </button>
              </div>
              <div className="absolute inset-0 -z-10 rounded-full bg-white opacity-40 blur-xl dark:bg-black" />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-b from-transparent to-white to-70% dark:to-black" />
          </div>
        </div>
      </div>
    </section>
  );
}
