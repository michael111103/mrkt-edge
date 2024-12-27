import React from "react";
import { Sparkles, ArrowUpCircle, ArrowDownCircle } from "lucide-react";

interface HeadlineAnalysisMockProps {
  headline: string;
}

const HeadlineAnalysisMock = ({ headline }: HeadlineAnalysisMockProps) => {
  return (
    <div className="bg-gradient-to-br from-violet-500/65 via-indigo-500/40 to-purple-500/70 rounded-lg border border-[#333] p-3 shadow-xl transition-all duration-300 hover:border-blue-400/30 hover:shadow-[0_0_15px_rgba(147,51,234,0.07)]">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-blue-300" />
          <h3 className="text-sm font-medium text-white">MRKT AI Analysis</h3>
        </div>
      </div>
      <div className="flex flex-col gap-2 bg-black/50 p-3 rounded-lg border border-indigo-500/20">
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
  );
};

export default HeadlineAnalysisMock;
