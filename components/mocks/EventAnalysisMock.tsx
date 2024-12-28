import { ResponsiveContainer, BarChart, Bar, YAxis, Tooltip } from "recharts";

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/80 border border-[#333] p-2 rounded-lg text-sm">
        <p className="text-white">{`${payload[0].payload.date}: ${payload[0].value}%`}</p>
      </div>
    );
  }
  return null;
};

export default function EventAnalysisMock() {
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

  return (
    <div className="h-[200px]">
      <div className="text-sm text-white/60 mb-2">US CPI YoY %</div>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={cpiData}
          margin={{ top: 0, right: 10, left: 0, bottom: 20 }}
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
  );
}
