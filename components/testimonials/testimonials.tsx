import { cn } from "@/lib/utils";
import { Marquee } from "@/components/magicui/marquee";
import { StarFilledIcon } from "@radix-ui/react-icons";
import Section from "../landing/section";
import { useEffect, useState } from "react";
import posthog from "posthog-js";
import { useInView } from "framer-motion";
import { useRef } from "react";

export const Highlight = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <span className={cn("text-violet-400/90 font-medium", className)}>
      {children}
    </span>
  );
};

export interface TestimonialCardProps {
  name: string;
  location: string;
  img?: string;
  description: React.ReactNode;
  className?: string;
  [key: string]: any;
}

export const TestimonialCard = ({
  description,
  name,
  img,
  location,
  className,
  ...props
}: TestimonialCardProps) => (
  <div
    className={cn(
      "mb-4 flex w-full cursor-pointer flex-col gap-4 rounded-xl p-6",
      "bg-neutral-900/50 backdrop-blur-sm",
      "transition-all duration-300 ease-in-out hover:bg-neutral-900/70",
      "border border-neutral-800",
      className
    )}
    {...props}
  >
    <div className="select-none text-sm font-normal leading-relaxed tracking-wide text-neutral-300">
      {description}
    </div>

    <div className="flex w-full select-none items-center justify-between">
      <div className="flex items-center gap-3">
        <img
          src={
            img ||
            `https://api.dicebear.com/7.x/initials/svg?seed=${name}&backgroundColor=27272a`
          }
          className="h-8 w-8 rounded-full ring-1 ring-neutral-700"
          alt={name}
        />
        <div>
          <p className="text-sm font-medium text-neutral-200">{name}</p>
          <p className="text-xs font-normal text-neutral-500">{location}</p>
        </div>
      </div>

      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <StarFilledIcon key={i} className="size-4 text-yellow-500/80" />
        ))}
      </div>
    </div>
  </div>
);

// Convert your existing testimonials to the new format
const testimonials = [
  {
    name: "Shiv Sekhon",
    location: "CA",
    description: (
      <p>
        MRKT is by far the most useful tool for trading I&apos;ve come across.
        <Highlight>
          The access to real-time news headlines without needing an expensive
          Bloomberg or Reuters terminal is incredible!
        </Highlight>
        What really sets it apart is the AI insights feature.
      </p>
    ),
  },
  {
    name: "Sachintha Herath",
    location: "CA",
    description: (
      <p>
        Great team with an amazing product!
        <Highlight>
          They even have a team for managing user feedback, which shows how much
          they care about MRKT.
        </Highlight>
        10/10 world class experience.
      </p>
    ),
  },
  {
    name: "Nayan",
    location: "UK",
    description: (
      <p>
        I&apos;ve been testing this platform for the past month, and to say I am
        impressed would be an understatement.
        <Highlight>
          The quality of content is concise, clear, and incredibly informative.
        </Highlight>
      </p>
    ),
  },
  {
    name: "Khaled Khatib",
    location: "PL",
    description: (
      <p>
        The terminal is highly professional and offers a wide range of useful
        features for anyone aiming to advance their trading career while keeping
        up with real-time market data and economic events.
      </p>
    ),
  },
  {
    name: "Paco",
    location: "US",
    description: (
      <p>
        MRKT is a phenomenal tool that has truly elevated my trading strategies.
        <Highlight>
          It provides real-time market data, sentiment analysis of headlines,
          and an economic calendar that keeps me ahead of important events.
        </Highlight>
      </p>
    ),
  },
  {
    name: "Miguel Geraldo",
    location: "PT",
    description: (
      <p>
        <Highlight>
          The UI is very simple to use, with all important information in just
          one website.
        </Highlight>
        The AI insights and explanations of economic events and news are top
        notch.
      </p>
    ),
  },
  {
    name: "Nick",
    location: "US",
    description: (
      <p>
        Amazing platform, super easy to use.
        <Highlight>
          Really breaks down data reports well and headlines using their AI
          feature.
        </Highlight>
        Game changer for sure 10/10 recommend!
      </p>
    ),
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      posthog.capture("testimonials_viewed", {
        once: true,
        variant: posthog.get_property("homepage_variant"),
      });
    }
  }, [isInView]);
  return (
    <Section
      title="Testimonials"
      subtitle="What Our Users Say"
      className="bg-black -mt-32"
    >
      <div className="container mx-auto px-4 md:px-8" ref={ref}>
        <div className="relative max-h-[750px] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[0, 1, 2].map((columnIndex) => (
              <Marquee
                key={columnIndex}
                vertical
                className={cn("h-[750px]", {
                  "[--duration:40s]": columnIndex === 0,
                  "[--duration:35s]": columnIndex === 1,
                  "[--duration:45s]": columnIndex === 2,
                })}
              >
                <div className="flex flex-col gap-4">
                  {testimonials
                    .filter((_, idx) => idx % 3 === columnIndex)
                    .map((testimonial, idx) => (
                      <TestimonialCard
                        key={idx}
                        {...testimonial}
                        className="w-full min-w-[300px]"
                      />
                    ))}
                </div>
              </Marquee>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 w-full bg-gradient-to-t from-black from-20%"></div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 w-full bg-gradient-to-b from-black from-20%"></div>
        </div>
      </div>
    </Section>
  );
}
