import { cn } from "@/lib/utils";
import Marquee from "@/components/magicui/marquee";
import { StarFilledIcon } from "@radix-ui/react-icons";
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
        "bg-violet-400/10 p-1 py-0.5 font-bold text-violet-500 dark:bg-violet-400/10 dark:text-violet-400",
        className
      )}
    >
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
      "mb-4 flex w-full cursor-pointer break-inside-avoid flex-col items-center justify-between gap-6 rounded-xl p-4",
      "border border-neutral-200 bg-white",
      "dark:bg-black dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]",
      className
    )}
    {...props}
  >
    <div className="select-none text-md font-normal text-neutral-700 dark:text-neutral-400">
      {description}
      <div className="flex flex-row py-1">
        {[...Array(5)].map((_, i) => (
          <StarFilledIcon key={i} className="size-4 text-yellow-500" />
        ))}
      </div>
    </div>

    <div className="flex w-full select-none items-center justify-start gap-5">
      <img
        src={
          img ||
          `https://api.dicebear.com/7.x/initials/svg?seed=${name}&backgroundColor=27272a`
        }
        className="h-10 w-10 rounded-full ring-1 ring-zinc-800/50 ring-offset-2 ring-offset-black"
        alt={name}
      />

      <div>
        <p className="font-medium text-neutral-500">{name}</p>
        <p className="text-xs font-normal text-neutral-400">{location}</p>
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
        MRKT AI is by far the most useful tool for trading I've come across.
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
        MRKT AI is a phenomenal tool that has truly elevated my trading
        strategies.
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
  return (
    <Section
      title="Testimonials"
      subtitle="What Our Users Say"
      className="bg-black"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="relative mt-6 max-h-[650px] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[0, 1, 2].map((columnIndex) => (
              <Marquee
                key={columnIndex}
                vertical
                className={cn("h-[650px]", {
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
