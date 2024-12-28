import { AnimatedList } from "@/components/ui/animated-list";
import { cn } from "@/lib/utils";
import React from "react";
import { Sparkles } from "lucide-react";

interface PredictionData {
  title: string;
  currentValue: string;
  predictedRange: string;
  probability: string;
  date: string;
  color: string;
}

const predictions: PredictionData[] = [
  {
    title: "US CPI Prediction",
    currentValue: "3.1%",
    predictedRange: "2.9% - 3.2%",
    probability: "85%",
    date: "Mar 12",
    color: "#FF3D71",
  },
  {
    title: "US NFP Prediction",
    currentValue: "216K",
    predictedRange: "180K - 230K",
    probability: "78%",
    date: "Mar 8",
    color: "#00C9A7",
  },
  //   {
  //     title: "JP GDP Prediction",
  //     currentValue: "1.4%",
  //     predictedRange: "1.2% - 1.6%",
  //     probability: "82%",
  //     date: "Mar 11",
  //     color: "#1E86FF",
  //   },
];

const DataPredictionCard = ({
  title,
  currentValue,
  predictedRange,
  probability,
  date,
  color,
}: PredictionData) => {
  return (
    <div className="flex items-center justify-center p-2 w-full">
      <div className="bg-gradient-to-br from-purple-500/60 via-indigo-500/60 to-blue-500/60 rounded-lg border-2 border-[#111] p-3 sm:p-4 shadow-xl w-[95%] sm:w-[85%]">
        <div className="flex items-center justify-between mb-2 sm:mb-2">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-yellow-500" />
            <h3 className="text-lg font-semibold text-white">{title}</h3>
          </div>
        </div>

        <div className="flex text-left justify-between bg-black/60 p-2 rounded-lg border border-purple-400/30">
          <div>
            <p className="text-xs sm:text-sm font-medium text-gray-100 antialiased">
              AI Estimate
            </p>
            <p className="text-sm sm:text-md font-semibold text-violet-300 mt-0.5 sm:mt-1 antialiased">
              {currentValue}
            </p>
          </div>
          <div className="flex gap-2 sm:gap-3 md:gap-4">
            <div>
              <p className="text-xs sm:text-xs font-medium text-gray-100 antialiased">
                Min
              </p>
              <p className="text-xs sm:text-xs font-semibold text-gray-100 mt-0.5 sm:mt-1 antialiased">
                {predictedRange.split(" - ")[0]}
              </p>
            </div>
            <div>
              <p className="text-xs sm:text-xs font-medium text-gray-100 antialiased">
                Max
              </p>
              <p className="text-xs sm:text-xs font-semibold text-gray-100 mt-0.5 sm:mt-1 antialiased">
                {predictedRange.split(" - ")[1]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export function DataPredictionList() {
  return (
    <div className="w-full">
      <AnimatedList delay={3000}>
        {predictions.map((prediction, idx) => (
          <div
            key={idx}
            className="transition-all duration-300 hover:scale-[1.02] hover:brightness-125"
          >
            <DataPredictionCard {...prediction} />
          </div>
        ))}
      </AnimatedList>
    </div>
  );
}
