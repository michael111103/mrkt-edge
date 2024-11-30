import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export const GlobalRatesMock = () => {
  const data = [
    { date: "Feb 2022", BOE: 0.5, BOC: 0.25, BOJ: 0, ECB: 0, FED: 0.25 },
    { date: "Jun 2022", BOE: 1.25, BOC: 1.5, BOJ: 0, ECB: 0, FED: 1.75 },
    { date: "Oct 2022", BOE: 2.25, BOC: 3.25, BOJ: 0, ECB: 1.5, FED: 3.25 },
    { date: "Mar 2023", BOE: 4.25, BOC: 4.5, BOJ: 0, ECB: 3, FED: 4.75 },
    { date: "Jul 2023", BOE: 5.25, BOC: 5, BOJ: 0, ECB: 4, FED: 5.25 },
    { date: "Dec 2023", BOE: 5.25, BOC: 5, BOJ: 0, ECB: 4.5, FED: 5.5 },
    { date: "May 2024", BOE: 5, BOC: 4.5, BOJ: 0.25, ECB: 4.5, FED: 5.25 },
    { date: "Nov 2024", BOE: 4.5, BOC: 4, BOJ: 0.25, ECB: 4, FED: 4.75 },
  ];

  const centralBanks = [
    { id: "BOE", name: "BoE", flag: "🇬🇧" },
    { id: "BOC", name: "BoC", flag: "🇨🇦" },
    { id: "BOJ", name: "BoJ", flag: "🇯🇵" },
    { id: "ECB", name: "ECB", flag: "🇪🇺" },
    { id: "FED", name: "FED", flag: "🇺🇸" },
  ];

  const colors = {
    BOE: "#3b82f6", // Blue
    BOC: "#22c55e", // Green
    BOJ: "#0ea5e9", // Sky blue
    ECB: "#10b981", // Emerald
    FED: "#2563eb", // Royal blue
  };

  return (
    <div className="p-6 h-full">
      <div className="flex gap-2 mb-6">
        {centralBanks.map((bank) => (
          <motion.button
            key={bank.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-[#222] text-white px-3 py-1.5 text-sm rounded-md border border-[#333] flex items-center gap-2"
          >
            <span>{bank.flag}</span>
            <span>{bank.name}</span>
          </motion.button>
        ))}
      </div>

      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
          >
            <XAxis
              dataKey="date"
              stroke="#666"
              tick={{ fill: "#666", fontSize: 12 }}
              axisLine={{ stroke: "#333" }}
            />
            <YAxis
              stroke="#666"
              tick={{ fill: "#666", fontSize: 12 }}
              axisLine={{ stroke: "#333" }}
              domain={[-2, 6]}
              ticks={[-2, 0, 2, 4, 6]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#333",
                border: "none",
                borderRadius: "4px",
              }}
              itemStyle={{ color: "#fff" }}
              labelStyle={{ color: "#666" }}
            />
            {Object.entries(colors).map(([bank, color]) => (
              <Line
                key={bank}
                type="monotone"
                dataKey={bank}
                stroke={color}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
