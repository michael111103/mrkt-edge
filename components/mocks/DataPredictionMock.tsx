import React from "react";
import { Sparkles } from "lucide-react";

const DataPredictionMock = () => {
  return (
    <div className="absolute md:top-96 top-56 -right-10 h-[200px] w-[200px] md:w-[300px] sm:w-[200px] xs:w-[100px] z-[100] backdrop-blur-xl px-4 md:px-0">
      <div className="bg-gradient-to-br from-purple-500/60 via-indigo-500/60 to-blue-500/60 rounded-lg border-2 border-[#111] p-4 mt-4 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-purple-200" />
            <h3 className="text-lg md:text-xl font-semibold text-white">
              AI Prediction
            </h3>
          </div>
        </div>

        <div className="flex text-left justify-between bg-black/60 p-3 md:p-4 rounded-lg border border-purple-400/30">
          <div>
            <span className="text-sm md:text-md font-medium text-gray-100 antialiased">
              Estimated Actual
            </span>
            <div className="text-lg font-semibold text-violet-300 mt-1 antialiased">
              3.8%
            </div>
          </div>
          <div className="flex gap-3 md:gap-4">
            <div>
              <span className="text-sm font-medium text-gray-100 antialiased">
                Min
              </span>
              <div className="text-sm font-semibold text-gray-100 mt-1 antialiased">
                3.5%
              </div>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-100 antialiased">
                Max
              </span>
              <div className="text-sm font-semibold text-gray-100 mt-1 antialiased">
                4.1%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataPredictionMock;
