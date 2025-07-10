"use client";

import { cn } from "@/lib/utils";
import { AnimatedList } from "@/components/magicui/animated-list";

interface Item {
  name: string;
  description: string;
  icon: string;
  color: string;
  time: string;
}

let notifications = [
  {
    name: "🚨 ALERT",
    description: "RATE FUTURES NOW PRICE ABOUT...",
    time: "5s ago",

    icon: "MRKT",
    color: "#000",
  },
  {
    name: "🚨 ALERT",
    description: "US SHORT-TERM INTEREST-RATE...",
    time: "10s ago",
    icon: "MRKT",
    color: "#000",
  },
  {
    name: "🚨 ALERT",
    description: "TRUMP: POWELL SHOULD RESIGN...",
    time: "4s ago",
    icon: "MRKT",
    color: "#000",
  },
  {
    name: "🚨 ALERT",
    description: "U.S. PRIVATE-SECTOR DOWNTURNS...",
    time: "1s ago",
    icon: "MRKT",
    color: "#000",
  },
  {
    name: "🚨 ALERT",
    description: "RATE FUTURES NOW PRICE ABOUT...",
    time: "5s ago",

    icon: "MRKT",
    color: "#000",
  },
  {
    name: "🚨 ALERT",
    description: "US SHORT-TERM INTEREST-RATE...",
    time: "10s ago",
    icon: "MRKT",
    color: "#000",
  },
  {
    name: "🚨 ALERT",
    description: "TRUMP: POWELL SHOULD RESIGN...",
    time: "4s ago",
    icon: "MRKT",
    color: "#000",
  },
  {
    name: "🚨 ALERT",
    description: "U.S. PRIVATE-SECTOR DOWNTURNS...",
    time: "1s ago",
    icon: "MRKT",
    color: "#000",
  },
];

notifications = Array.from({ length: 4 }, () => notifications).flat();

const Notification = ({ name, description, icon, color, time }: Item) => {
  return (
    <figure
      className={cn(
        "relative mx-auto min-h-fit w-full max-w-[280px] cursor-pointer overflow-hidden rounded-xl p-3",
        // animation styles
        "transition-all duration-200 ease-in-out hover:scale-[103%]",
        // light styles
        "bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
        // dark styles
        "transform-gpu dark:bg-transparent dark:backdrop-blur-md dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <div
          className="flex size-8 items-center justify-center rounded-xl"
          style={{
            backgroundColor: color,
          }}
        >
          <span className="text-[10px]">{icon}</span>
        </div>
        <div className="flex flex-col overflow-hidden">
          <figcaption className="flex flex-row items-center whitespace-pre text-base font-medium dark:text-white ">
            <span className="text-xs sm:text-sm">{name}</span>
            <span className="mx-1">·</span>
            <span className="text-xs text-gray-300">{time}</span>
          </figcaption>
          <p className="text-xs font-normal dark:text-white/60">
            {description}
          </p>
        </div>
      </div>
    </figure>
  );
};

export function AnimatedNotifications({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex mt-6 h-[200px] md:h-[250px] w-full flex-col overflow-hidden p-2",
        className
      )}
    >
      <AnimatedList delay={1700}>
        {notifications.map((item, idx) => (
          <Notification {...item} key={idx} />
        ))}
      </AnimatedList>
    </div>
  );
}
