import { motion } from "framer-motion";
import { X } from "lucide-react";

export const EventAnalysisMock = () => {
  return (
    <div className="p-6 h-full mt-20">
      <div className="flex justify-between items-start mb-4 mt-16"></div>

      <div className="flex items-center gap-2 mb-4">
        <div className="flex items-center gap-1 bg-zinc-500/30 px-3 py-1 rounded-md">
          <span className="text-md text-gray-200">🇺🇸 US</span>
        </div>
        <span className="flex items-center gap-1 bg-zinc-500/30 px-3 py-1 rounded-md">
          USD
        </span>
        <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-md">
          High
        </span>
      </div>

      {/* Data Table */}
      <div className="bg-[#111] rounded-lg border border-[#333] p-4 mb-6">
        <div className="grid grid-cols-3 text-sm">
          <div>
            <div className="text-gray-400 mb-2">Actual</div>
            <div className="text-white">Pending</div>
          </div>
          <div>
            <div className="text-gray-400 mb-2">Forecast</div>
            <div className="text-white">2.5%</div>
          </div>
          <div>
            <div className="text-gray-400 mb-2">Previous</div>
            <div className="text-white">2.6%</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 bg-zinc-900 rounded-md p-1 mb-6">
        <button className="w-full h-8 rounded-sm bg-zinc-800 text-white">
          Analysis
        </button>
        <button className="w-full h-8 rounded-sm text-gray-400">Impact</button>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium text-white mb-2">
            MRKT AI Analysis
          </h3>
          <p className="text-gray-400 text-sm">
            The upcoming Consumer Price Index (CPI) release is critical given
            its strong correlation with inflation expectations and the Federal
            Reserve's monetary policy decisions. Currently, the market
            anticipates inflation pressures to remain moderate, but any
            significant deviation from previous values will likely adjust these
            expectations and influence Federal Reserve rate stance. Given the
            current economic backdrop, with inflation anxiety lingering, this
            event could drive investor sentiment across forex, equity, and gold
            markets.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-medium text-white mb-2">
            Event Significance
          </h3>

          <p className="text-gray-400 text-sm">
            The CPI is a key inflation indicator that influences Federal Reserve
            policy. Its relevance is heightened in the current economic climate,
            where inflation rates are pivotal for growth and monetary tightening
            considerations.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-medium text-white mb-2">
            Potential Risks
          </h3>
          <p className="text-gray-400 text-sm">
            The absence of a forecast introduces significant uncertainty,
            heightening the risk of unexpected inflationary pressures. If CPI
            deviates significantly from the previous value, it may trigger
            heightened market volatility.
          </p>
        </div>
      </div>
    </div>
  );
};
