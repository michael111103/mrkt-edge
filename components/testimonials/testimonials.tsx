import { cn } from "@/lib/utils";
import { StarFilledIcon } from "@radix-ui/react-icons";
import { useEffect, useRef } from "react";
import Section from "../landing/section";

export const Highlight = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={cn(
        "bg-violet-500/10 p-1 py-0.5 font-medium text-violet-400 dark:bg-violet-500/10 dark:text-violet-400",
        className
      )}
    >
      {children}
    </span>
  );
};

interface TestimonialCardProps {
  title: string;
  content: React.ReactNode;
  author: string;
  location: string;
  className?: string;
}

const TestimonialCard = ({
  title,
  content,
  author,
  location,
  className,
}: TestimonialCardProps) => (
  <div
    className={cn(
      "group relative flex w-72 shrink-0 cursor-pointer flex-col justify-between rounded-xl p-8",
      "bg-[#0A0A0A]",
      "border border-zinc-800/50 hover:border-zinc-700/50 transition-all duration-300",
      "backdrop-blur-sm",
      "hover:shadow-lg hover:shadow-cyan-950/10",
      "min-h-[400px] lg:min-w-[450px]",
      className
    )}
  >
    <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-cyan-500/[0.02] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

    <div className="relative">
      <div className="flex flex-row gap-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <StarFilledIcon
            key={i}
            className="size-4 text-yellow-400/90 transition-all duration-300 group-hover:text-yellow-400"
          />
        ))}
      </div>

      <h3 className="text-xl font-bold text-white/90 mb-4 transition-colors duration-300 group-hover:text-white">
        {title}
      </h3>

      <div className="text-zinc-400 mb-8 leading-relaxed group-hover:text-zinc-300 transition-colors duration-300">
        {content}
      </div>
    </div>

    <div className="relative flex items-center justify-between text-sm text-zinc-500 pt-4 border-t border-zinc-800/30 group-hover:border-zinc-800/50 transition-colors duration-300">
      <span className="font-medium group-hover:text-zinc-400">{author}</span>
      <span className="text-zinc-600">{location}</span>
    </div>
  </div>
);

const testimonials = [
  {
    title: "Essential Trading Companion for Real-Time Market Intelligence",
    content: (
      <p>
        MRKT AI is by far the most useful tool for trading I've come across.
        <Highlight>
          The access to real-time news headlines without needing an expensive
          Bloomberg or Reuters terminal is incredible!
        </Highlight>
        What really sets it apart is the AI insights feature, which simplifies
        understanding market sentiment and macro economic impact through news
        headlines and central bank speeches.
      </p>
    ),
    author: "Shiv Sekhon",
    location: "CA",
  },
  {
    title: "Great team with an amazing product",
    content: (
      <p>
        Great team with an amazing product!
        <Highlight>
          They even have a team for managing user feedback, which shows how much
          they care about MRKT.
        </Highlight>
        10/10 world class experience, would recommend for anyone trying to level
        up their trading.
      </p>
    ),
    author: "Sachintha Herath",
    location: "CA",
  },
  {
    title: "Unrivaled",
    content: (
      <p>
        I've been testing this platform for the past month, and to say I am
        impressed would be an understatement.
        <Highlight>
          The quality of content is concise, clear, and incredibly informative.
        </Highlight>
        The accuracy of the predictions and insights provided by the AI has been
        nothing short of amazing.
      </p>
    ),
    author: "Nayan",
    location: "UK",
  },
  {
    title: "A Professional Terminal Packed with Powerful Features",
    content: (
      <p>
        The terminal is highly professional and offers a wide range of useful
        features for anyone aiming to advance their trading career while keeping
        up with real-time market data and economic events.
      </p>
    ),
    author: "Khaled Khatib",
    location: "PL",
  },
  {
    title: "ONE STOP SHOP FOR ALL UR TRADING NEEDS",
    content: (
      <p>
        MRKT AI is a phenomenal tool that has truly elevated my trading
        strategies.
        <Highlight>
          It provides real-time market data, sentiment analysis of headlines,
          and an economic calendar that keeps me ahead of important events.
        </Highlight>
      </p>
    ),
    author: "Paco",
    location: "US",
  },
  {
    title: "A very complete economic info and news website",
    content: (
      <p>
        <Highlight>
          The UI is very simple to use, with all important information in just
          one website.
        </Highlight>
        The AI insights and explanations of economic events and news are top
        notch.
      </p>
    ),
    author: "Miguel Geraldo",
    location: "PT",
  },
  {
    title: "Amazing platform",
    content: (
      <p>
        Amazing platform, super easy to use.
        <Highlight>
          Really breaks down data reports well and headlines using their AI
          feature.
        </Highlight>
        Game changer for sure 10/10 recommend!
      </p>
    ),
    author: "Nick",
    location: "US",
  },
];

export default function Testimonials() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    let animationFrameId: number;
    let scrollPosition = 0;
    const speed = 0.3; // Adjust this value to control scroll speed

    const scroll = () => {
      if (!scrollContainer) return;

      scrollPosition += speed;

      // Reset scroll position when reaching half of the content
      // (since we duplicated the content)
      const halfWidth = scrollContainer.scrollWidth / 2;
      if (scrollPosition >= halfWidth) {
        scrollPosition = 0;
        scrollContainer.scrollLeft = 0;
      }

      scrollContainer.scrollLeft = scrollPosition;
      animationFrameId = requestAnimationFrame(scroll);
    };

    // Start the animation
    animationFrameId = requestAnimationFrame(scroll);

    // Pause scrolling when user interacts
    const handleInteraction = () => {
      cancelAnimationFrame(animationFrameId);

      // Resume scrolling after 4 seconds of no interaction
      const resumeTimeout = setTimeout(() => {
        scrollPosition = scrollContainer.scrollLeft;
        animationFrameId = requestAnimationFrame(scroll);
      }, 4000);

      // Cleanup timeout if user interacts again
      return () => clearTimeout(resumeTimeout);
    };

    scrollContainer.addEventListener("mouseenter", handleInteraction);
    scrollContainer.addEventListener("touchstart", handleInteraction);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (scrollContainer) {
        scrollContainer.removeEventListener("mouseenter", handleInteraction);
        scrollContainer.removeEventListener("touchstart", handleInteraction);
      }
    };
  }, []);

  return (
    <Section
      title="Testimonials"
      subtitle="What Our Users Say"
      className="bg-black"
    >
      <div className="relative mx-auto mt-6 max-w-[100vw] overflow-hidden">
        <div
          ref={scrollContainerRef}
          className={cn(
            "flex w-full flex-row gap-6 overflow-x-auto py-14",
            "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          )}
        >
          {[...testimonials, ...testimonials, ...testimonials].map(
            (testimonial, idx) => (
              <TestimonialCard
                key={idx}
                {...testimonial}
                className="min-w-[270px] lg:min-w-[350px]"
              />
            )
          )}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-1/5 bg-gradient-to-r from-black md:block"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-1/5 bg-gradient-to-l from-black md:block"></div>
      </div>
    </Section>
  );
}
