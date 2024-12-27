import { Brain, Copy, ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedList } from "@/components/ui/animated-list";
import { useState } from "react";
import HeadlineAnalysisMock from "./HeadlineAnalysisMock";

export const HeadlinesMock = () => {
  const [expandedHeadline, setExpandedHeadline] = useState<string>("2");

  const mockHeadlines = [
    {
      id: "1",
      time: "Just now",
      text: "POWELL: WE ARE AIMING FOR 2% INFLATION, NOT APPROPRIATE TO UNDERSHOOT ON THAT",
    },
    {
      id: "2",
      time: "1 minute ago",
      text: "POWELL: CAN BE CAREFUL ABOUT CUTTING RATES",
    },
    {
      id: "3",
      time: "1 minute ago",
      text: "POWELL: MINDFUL OF RISKS WE GO TOO FAR, TOO FAST",
    },
    {
      id: "4",
      time: "Just now",
      text: "POWELL: WE ARE AIMING FOR 2% INFLATION, NOT APPROPRIATE TO UNDERSHOOT ON THAT",
    },
    {
      id: "5",
      time: "1 minute ago",
      text: "POWELL: CAN BE CAREFUL ABOUT CUTTING RATES",
    },
    {
      id: "6",
      time: "1 minute ago",
      text: "POWELL: MINDFUL OF RISKS WE GO TOO FAR, TOO FAST",
    },
  ].reverse();

  return (
    <div className="p-6 h-[calc(100%-70px)]">
      <div className="relative h-[calc(100%-20px)] overflow-hidden">
        <div className="absolute left-[15px] top-0 bottom-0 w-px bg-gray-200"></div>
        <AnimatedList>
          {mockHeadlines.map((headline) => (
            <div key={headline.id} className="relative pl-6 mb-1">
              <div className="absolute left-[10px] w-[11px] h-[11px] rounded-full bg-white"></div>
              <div className="ml-6">
                <div className="p-2 rounded-lg hover:bg-gray-800">
                  <div className="text-sm text-gray-400 mb-1">
                    {headline.time}
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-gray-400 text-sm flex-1 hover:text-white">
                      {headline.text}
                    </p>
                    <div className="flex items-center gap-2">
                      {headline.id === "2" && (
                        <>
                          <ChevronUp className="w-5 h-5 text-white opacity-50 hover:opacity-100 flex-shrink-0" />
                          <Brain className="w-5 h-5 text-white opacity-50 hover:opacity-100 flex-shrink-0 cursor-pointer" />
                          <Copy className="w-5 h-5 text-white opacity-50 hover:opacity-100 flex-shrink-0 cursor-pointer" />
                        </>
                      )}
                    </div>
                  </div>
                </div>
                {headline.id === "2" && (
                  <div className="mt-1">
                    <HeadlineAnalysisMock headline={headline.text} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </AnimatedList>
      </div>
    </div>
  );
};
