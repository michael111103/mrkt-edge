import React from "react";
import { Sparkles, ArrowUpCircle, ArrowDownCircle } from "lucide-react";

interface HeadlineAnalysisMockProps {
  headline: string;
}

const HeadlineAnalysisMock = ({ headline }: HeadlineAnalysisMockProps) => {
  return (
    <div className="flex items-center justify-center p-2 w-full">
      <div
        className="bg-gradient-to-br from-purple-500/20 via-indigo-500/20 to-blue-500/20 rounded-lg 
                  border border-purple-500/30 p-4 w-full
                  shadow-[0_0_15px_rgba(168,85,247,0.15)]
                  backdrop-blur-sm"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="text-md font-semibold text-white">
              Headline Analysis
            </h3>
          </div>
        </div>

        <div
          className="flex flex-col bg-black/40 backdrop-blur-sm p-4 rounded-lg
                     border border-purple-500/20"
        >
          <p className="text-white text-xs font-medium">{headline}</p>
          <div className="text-xs text-gray-400 leading-relaxed">
            Powell signals cautious rate cut approach, supporting continued USD
            strength.
          </div>

          <div className="flex gap-2">
            <div className="flex items-center gap-1 bg-[#111] text-green-400 px-2 py-0.5 rounded-full text-xs font-medium border border-green-950">
              <ArrowUpCircle className="w-3 h-3" />
              <span>USD</span>
            </div>
            <div className="flex items-center gap-1 bg-[#111] text-red-400 px-2 py-0.5 rounded-full text-xs font-medium border border-red-950">
              <ArrowDownCircle className="w-3 h-3" />
              <span>GOLD</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeadlineAnalysisMock;
