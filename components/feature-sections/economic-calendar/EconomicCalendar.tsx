import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { mockEvents } from "./constants/EconomicCalendarConstants";

export function EconomicCalendar() {
  const [currentImpact, setCurrentImpact] = useState<"High" | "Medium" | "Low">(
    "High"
  );

  useEffect(() => {
    const impacts: ("High" | "Medium" | "Low")[] = ["High", "Medium", "Low"];
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % impacts.length;
      setCurrentImpact(impacts[index]);
    }, 5000); // Change impact every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-900 rounded-lg p-4 w-full mx-auto">
      <div className="flex justify-end mb-4">
        <div className="flex space-x-2 bg-gray-800 rounded-lg p-1">
          {["High", "Medium", "Low"].map((impact) => (
            <motion.button
              key={impact}
              className={`px-3 py-1 rounded-md text-sm font-medium ${
                currentImpact === impact
                  ? "bg-blue-600 text-white"
                  : "text-gray-300"
              }`}
              animate={{
                scale: currentImpact === impact ? 1.05 : 1,
                transition: { duration: 0.3 },
              }}
            >
              {impact}
            </motion.button>
          ))}
        </div>
      </div>
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-400 border-b border-gray-700">
            <th className="py-2 pr-4">Time</th>
            <th className="py-2 pr-4">Cur.</th>
            <th className="py-2 pr-4 text-center">Impact</th>{" "}
            {/* Added text-center class */}
            <th className="py-2 pr-4">Event</th>
            <th className="py-2 pr-4">Actual</th>
            <th className="py-2 pr-4">Forecast</th>
            <th className="py-2">Previous</th>
          </tr>
        </thead>
        <tbody>
          {mockEvents
            .filter((event) => event.impact === currentImpact)
            .map((event, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-white border-b border-gray-800"
              >
                <td className="py-3 pr-4">{event.time}</td>
                <td className="pr-4">{event.currency}</td>
                <td className="pr-4 text-center">
                  <span
                    className={`inline-block w-3 h-3 rounded-full ${
                      event.impact === "High"
                        ? "bg-red-500"
                        : event.impact === "Medium"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                    }`}
                  ></span>
                </td>
                <td className="pr-4">{event.event}</td>
                <td className="pr-4">{event.actual}</td>
                <td className="pr-4">{event.forecast}</td>
                <td>{event.previous}</td>
              </motion.tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
