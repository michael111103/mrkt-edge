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
  //   {
  //     title: "US NFP Prediction",
  //     currentValue: "216K",
  //     predictedRange: "180K - 230K",
  //     probability: "78%",
  //     date: "Mar 8",
  //     color: "#00C9A7",
  //   },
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
      <div
        className="bg-gradient-to-br from-purple-500/20 via-indigo-500/20 to-blue-500/20 rounded-lg 
                      border border-purple-500/30 p-4 w-[95%] sm:w-[85%]
                      shadow-[0_0_15px_rgba(168,85,247,0.15)]"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="text-md font-semibold text-white">{title}</h3>
          </div>
        </div>

        <div
          className="flex items-center justify-between bg-black/40 p-4 rounded-lg
                        border border-purple-500/20"
        >
          <div>
            <span className="text-sm text-gray-300">AI Estimate</span>
            <div className="text-2xl font-medium text-purple-300 mt-1">
              {currentValue}
            </div>
          </div>
          <div className="flex gap-4">
            <div>
              <span className="text-sm text-gray-300">Min</span>
              <div className="text-md font-medium text-gray-200 mt-1">
                {predictedRange.split(" - ")[0]}
              </div>
            </div>
            <div>
              <span className="text-sm text-gray-300">Max</span>
              <div className="text-md font-medium text-gray-200 mt-1">
                {predictedRange.split(" - ")[1]}
              </div>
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
