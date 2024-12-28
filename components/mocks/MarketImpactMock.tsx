import React from "react";

interface MarketImpactItem {
  asset: string;
  sentiment: "BULLISH" | "BEARISH";
}

const MarketImpactMock = () => {
  const higherThanForecast: MarketImpactItem[] = [
    { asset: "CURRENCY", sentiment: "BULLISH" },
    { asset: "EQUITIES", sentiment: "BEARISH" },
    { asset: "GOLD", sentiment: "BEARISH" },
  ];

  return (
    <div className="p-4 space-y-2">
      {/* Scenario Alert */}
      <div
        className="bg-gradient-to-br from-purple-500/20 via-indigo-500/20 to-blue-500/20 rounded-lg 
                      border border-purple-500/30 p-4
                      shadow-[0_0_15px_rgba(168,85,247,0.15)]"
      >
        <div className="flex items-center gap-1 mb-2">
          <h3 className="text-sm font-medium text-purple-300">
            CPI report released higher than forecast
          </h3>
        </div>

        <div className="space-y-2">
          {higherThanForecast.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-black/40 
                         border border-purple-500/20 rounded-lg p-3
                         hover:border-purple-500/50 hover:bg-black/50 
                         transition-all duration-300"
            >
              <span className="text-sm text-gray-300 font-medium">
                {item.asset}
              </span>
              <div
                className={`text-xs px-2 py-0.5 rounded-full font-medium 
                  ${
                    item.sentiment === "BULLISH"
                      ? "bg-green-500/20 text-green-400 border border-green-500/40 shadow-[0_0_10px_rgba(34,197,94,0.2)]"
                      : "bg-red-500/20 text-red-400 border border-red-500/40 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
                  }`}
              >
                {item.sentiment === "BULLISH" ? "↑" : "↓"} {item.sentiment}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketImpactMock;
