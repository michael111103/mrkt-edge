import { BarChart, Bar, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export const EventAnalysisMock = () => {
  const cpiData = [
    { date: "Jan 2023", value: 6.4 },
    { date: "Feb 2023", value: 6.0 },
    { date: "Mar 2023", value: 5.0 },
    { date: "Apr 2023", value: 4.9 },
    { date: "May 2023", value: 4.0 },
    { date: "Jun 2023", value: 3.0 },
    { date: "Jul 2023", value: 3.2 },
    { date: "Aug 2023", value: 3.7 },
    { date: "Sep 2023", value: 3.7 },
    { date: "Oct 2023", value: 3.2 },
    { date: "Nov 2023", value: 3.1 },
    { date: "Dec 2023", value: 3.4 },
    { date: "Jan 2024", value: 3.1 },
    { date: "Feb 2024", value: 3.2 },
    { date: "Mar 2024", value: 3.5 },
    { date: "Apr 2024", value: 3.4 },
    { date: "May 2024", value: 3.3 },
    { date: "Jun 2024", value: 3.0 },
    { date: "Jul 2024", value: 2.9 },
    { date: "Aug 2024", value: 2.5 },
    { date: "Sep 2024", value: 2.4 },
    { date: "Oct 2024", value: 2.6 },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1f2937] border border-[#374151] rounded-lg p-2 text-sm">
          <p className="text-white">{`${payload[0].payload.date}: ${payload[0].value}%`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6">
      <div className="h-[200px] mb-8">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={cpiData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#999", fontSize: 12 }}
              domain={[0, 8]}
              tickCount={5}
              width={30}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "rgba(255,255,255,0.1)" }}
            />
            <Bar
              dataKey="value"
              fill="#8b5cf6"
              radius={[4, 4, 0, 0]}
              maxBarSize={12}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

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

      <div className="grid grid-cols-2 bg-zinc-900 rounded-md p-1 mb-6">
        <button className="w-full h-8 rounded-sm bg-zinc-800 text-white">
          Analysis
        </button>
        <button className="w-full h-8 rounded-sm text-gray-400">Impact</button>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium text-white mb-2">MRKT Analysis</h3>
          <p className="text-gray-400 text-sm">
            The upcoming Consumer Price Index (CPI) release is critical given
            its strong correlation with inflation expectations and the Federal
            Reserve&apos;s monetary policy decisions. Currently, the market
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
      </div>
    </div>
  );
};
