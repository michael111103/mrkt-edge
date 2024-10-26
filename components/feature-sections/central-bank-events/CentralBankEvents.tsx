import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const mockEvents = [
  {
    date: "2023-06-14",
    bank: "Federal Reserve",
    event: "FOMC Meeting",
    priority: "High",
  },
  {
    date: "2023-06-15",
    bank: "European Central Bank",
    event: "Monetary Policy Decision",
    priority: "High",
  },
  {
    date: "2023-06-16",
    bank: "Bank of Japan",
    event: "Interest Rate Decision",
    priority: "Medium",
  },
  {
    date: "2023-06-22",
    bank: "Bank of England",
    event: "MPC Meeting",
    priority: "High",
  },
  {
    date: "2023-06-30",
    bank: "Reserve Bank of Australia",
    event: "Rate Statement",
    priority: "Medium",
  },
];

export function CentralBankEvents() {
  const [events, setEvents] = useState(mockEvents);

  useEffect(() => {
    const interval = setInterval(() => {
      setEvents((prevEvents) => {
        const [first, ...rest] = prevEvents;
        return [...rest, first];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-zinc-900 text-white p-4 rounded-lg shadow-lg max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Central Bank Events</h2>
      <div className="space-y-2">
        {events.slice(0, 3).map((event, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="bg-gray-800 p-3 rounded-md"
          >
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">{event.date}</span>
              <span
                className={`text-xs px-2 py-1 rounded ${
                  event.priority === "High" ? "bg-red-600" : "bg-yellow-600"
                }`}
              >
                {event.priority}
              </span>
            </div>
            <p className="font-semibold">{event.bank}</p>
            <p className="text-sm text-gray-300">{event.event}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
