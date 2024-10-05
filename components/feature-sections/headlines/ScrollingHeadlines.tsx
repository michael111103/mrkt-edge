import { useInView } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { headlines } from "./ScrollingHeadlinesConstants";

export const ScrollingHeadlines: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    if (isInView) {
      const intervalId = setInterval(() => {
        setScrollPosition((prevPosition) => {
          const newPosition = prevPosition + 1;
          if (newPosition >= headlines.length * 40) {
            // 40px is the height of each headline
            return 0;
          }
          return newPosition;
        });
      }, 50); // Adjust speed as needed

      return () => clearInterval(intervalId);
    }
  }, [isInView]);

  return (
    <div
      ref={containerRef}
      className="h-[400px] overflow-hidden bg-zinc-900 rounded-lg p-4"
    >
      <div
        className="transition-transform duration-300 ease-linear"
        style={{ transform: `translateY(-${scrollPosition}px)` }}
      >
        {headlines.concat(headlines).map((headline, index) => (
          <div
            key={index}
            className="h-[40px] flex items-center justify-between mb-2"
          >
            <span className="text-sm">{headline.title}</span>
            <span
              className={`text-xs px-2 py-1 rounded ${
                headline.sentiment === "Positive"
                  ? "bg-green-500"
                  : headline.sentiment === "Negative"
                  ? "bg-red-500"
                  : "bg-yellow-500"
              }`}
            >
              {headline.sentiment}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
