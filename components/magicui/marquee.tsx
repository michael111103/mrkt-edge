import { cn } from "@/lib/utils";
import React from "react";

interface MarqueeProps {
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "down";
  vertical?: boolean;
  className?: string;
  [key: string]: any;
}

const Marquee = ({
  children,
  direction = "left",
  vertical = false,
  className,
  ...props
}: MarqueeProps) => {
  return (
    <div
      className={cn(
        "group flex overflow-hidden",
        vertical ? "flex-col" : "flex-row",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "flex min-w-full flex-none justify-around gap-4",
          vertical ? "flex-col" : "flex-row",
          "animate-[marquee_var(--duration,40s)_linear_infinite]",
          direction === "right" && "direction-reverse",
          direction === "down" && "direction-reverse"
        )}
      >
        {children}
        {children}
      </div>
    </div>
  );
};

export default Marquee;
