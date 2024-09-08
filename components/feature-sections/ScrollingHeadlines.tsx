import { useInView } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

const headlines = [
  { title: "US Inflation Rate Drops to 2.1%", sentiment: "Positive" },
  { title: "Fed Signals Potential Rate Cut", sentiment: "Neutral" },
  {
    title: "Oil Prices Surge Amid Middle East Tensions",
    sentiment: "Negative",
  },
  { title: "Tech Stocks Rally on Strong Earnings", sentiment: "Positive" },
  { title: "Global Trade Tensions Ease", sentiment: "Positive" },
  { title: "Unemployment Rate Holds Steady at 3.8%", sentiment: "Neutral" },
  { title: "Crypto Market Sees Sharp Correction", sentiment: "Negative" },
  { title: "Housing Market Shows Signs of Cooling", sentiment: "Neutral" },
  // Add more headlines as needed
];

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
      className="h-[200px] overflow-hidden bg-gray-800 rounded-lg p-4"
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
