import { Sparkles } from "lucide-react";
import React from "react";

const EconomicSummaryMock = () => {
  return (
    <div className="absolute md:top-96 top-56 -left-10 h-[200px] w-[300px] z-[100] backdrop-blur-xl md:px-0">
      <div className="bg-gradient-to-br from-purple-500/60 via-indigo-500/60 to-blue-500/60 rounded-lg border-2 border-[#111] p-4 shadow-xl">
        <div className="flex items-center gap-2 mb-1">
          <div className="relative">
            <div className="absolute inset-0 animate-pulse bg-violet-500/30 rounded-full blur-sm" />
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-purple-200 relative" />
          </div>
          <h3 className="text-lg md:text-lg font-semibold text-white">
            FOMC Key Points
          </h3>
        </div>
        <div className="flex text-left bg-black/60 p-2 md:p-4 rounded-lg border border-purple-400/30">
          <p className="text-sm text-gray-200 leading-relaxed">
            <span className="bg-yellow-500/40 px-1.5 py-0.5 rounded">
              Mixed confidence & caution
            </span>{" "}
            in Fed's approach.{" "}
            <span className="bg-yellow-500/40 px-1.5 py-0.5 rounded">
              Firm 2% target commitment
            </span>
            .{" "}
            <span className="bg-yellow-500/40 px-1.5 py-0.5 rounded">
              Economic uncertainty persists
            </span>{" "}
            with more planned pauses in 2025.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EconomicSummaryMock;
