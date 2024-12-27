import React from "react";
import { Sparkles } from "lucide-react";

const DataPredictionMock = () => {
  return (
    <div className="flex items-center justify-center p-2 sm:p-4 w-full">
      <div className="bg-gradient-to-br from-purple-500/60 via-indigo-500/60 to-blue-500/60 rounded-lg border-2 border-[#111] p-3 sm:p-4 shadow-xl w-[95%] sm:w-[85%]">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-purple-200" />
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white">
              US CPI Prediction
            </h3>
          </div>
        </div>

        <div className="flex text-left justify-between bg-black/60 p-2.5 sm:p-3 md:p-4 rounded-lg border border-purple-400/30">
          <div>
            <p className="text-xs sm:text-sm font-medium text-gray-100 antialiased">
              Estimated Actual
            </p>
            <p className="text-sm sm:text-md font-semibold text-violet-300 mt-0.5 sm:mt-1 antialiased">
              2.7%
            </p>
          </div>
          <div className="flex gap-2 sm:gap-3 md:gap-4">
            <div>
              <p className="text-xs sm:text-sm font-medium text-gray-100 antialiased">
                Min
              </p>
              <p className="text-xs sm:text-sm font-semibold text-gray-100 mt-0.5 sm:mt-1 antialiased">
                2.6%
              </p>
            </div>
            <div>
              <p className="text-xs sm:text-sm font-medium text-gray-100 antialiased">
                Max
              </p>
              <p className="text-xs sm:text-sm font-semibold text-gray-100 mt-0.5 sm:mt-1 antialiased">
                2.8%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataPredictionMock;
