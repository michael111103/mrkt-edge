import React from "react";
import { Sparkles, ArrowUpCircle, ArrowDownCircle, Clock } from "lucide-react";

const HeadlineAnalysisMock = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-blue-500/60 via-indigo-500/60 to-purple-500/60 rounded-lg border border-[#111] p-3 shadow-xl w-[320px]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-blue-200" />
            <h3 className="text-sm font-semibold text-white">
              MRKT AI Analysis
            </h3>
          </div>
          <div className="flex items-center gap-1 text-gray-400 text-xs">
            <Clock className="w-3 h-3" />
            <span>2h ago</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 bg-black/60 p-3 rounded-lg border border-blue-400/30">
          <div className="text-white text-sm font-medium">
            POWELL: CAN BE CAREFUL ABOUT CUTTING RATES
          </div>
          <div className="text-xs text-gray-200 leading-relaxed">
            Fed Chair Powell's statement suggests a cautious approach to
            monetary policy easing. This conservative stance typically supports
            USD strength as higher rates are maintained for longer.
          </div>

          <div className="flex gap-2">
            <div className="flex items-center gap-1 bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full text-xs font-medium">
              <ArrowUpCircle className="w-3 h-3" />
              <span>USD</span>
            </div>
            <div className="flex items-center gap-1 bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full text-xs font-medium">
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
