import React from "react";
import { Sparkles } from "lucide-react";

const DataPredictionMock = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-4 mb-24">
      <div className="bg-gradient-to-br from-purple-500/60 via-indigo-500/60 to-blue-500/60 rounded-lg border-2 border-[#111] p-4 shadow-xl w-[280px]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-purple-200" />
            <h3 className="text-lg md:text-xl font-semibold text-white">
              US CPI Prediction
            </h3>
          </div>
        </div>

        <div className="flex text-left justify-between bg-black/60 p-3 md:p-4 rounded-lg border border-purple-400/30">
          <div>
            <span className="text-sm md:text-md font-medium text-gray-100 antialiased">
              Estimated Actual
            </span>
            <div className="text-lg font-semibold text-violet-300 mt-1 antialiased">
              2.7%
            </div>
          </div>
          <div className="flex gap-3 md:gap-4">
            <div>
              <span className="text-sm font-medium text-gray-100 antialiased">
                Min
              </span>
              <div className="text-sm font-semibold text-gray-100 mt-1 antialiased">
                2.6%
              </div>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-100 antialiased">
                Max
              </span>
              <div className="text-sm font-semibold text-gray-100 mt-1 antialiased">
                2.8%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataPredictionMock;
