import { motion } from "framer-motion";
import Flag from "react-flagkit";
import { Fragment } from "react";
import { ExternalLink, Sparkles } from "lucide-react";

export const CalendarMock = () => {
  const mockEvents = [
    {
      date: "Friday, December 6, 2024",
      events: [
        {
          time: "08:30 AM",
          country: "US",
          currency: "USD",
          impact: "High",
          event: "Average Hourly Earnings (MoM)",
          actual: "-",
          forecast: "-",
          previous: "0.40%",
        },
        {
          time: "08:30 AM",
          country: "US",
          currency: "USD",
          impact: "High",
          event: "Average Hourly Earnings (YoY)",
          actual: "-",
          forecast: "-",
          previous: "4%",
        },
        {
          time: "08:30 AM",
          country: "US",
          currency: "USD",
          impact: "High",
          event: "Nonfarm Payrolls",
          actual: "-",
          forecast: "-",
          previous: "12K",
        },
        {
          time: "10:00 AM",
          country: "US",
          currency: "USD",
          impact: "High",
          event: "Michigan Consumer Sentiment Index",
          actual: "-",
          forecast: "-",
          previous: "72",
        },
      ],
    },
    {
      date: "Wednesday, December 11, 2024",
      events: [
        {
          time: "08:30 AM",
          country: "US",
          currency: "USD",
          impact: "High",
          event: "Consumer Price Index (MoM)",
          actual: "-",
          forecast: "-",
          previous: "0.20%",
        },
        {
          time: "08:30 AM",
          country: "US",
          currency: "USD",
          impact: "High",
          event: "Consumer Price Index (YoY)",
          actual: "-",
          forecast: "-",
          previous: "2.60%",
        },
      ],
    },
  ];

  return (
    <div className="p-4 h-full mt-28">
      <div className="flex gap-2 mb-4">
        <div className="bg-[#222] text-white px-3 py-1.5 text-sm rounded-md border border-[#333] flex items-center gap-2">
          Countries (1)
          <span className="text-xs bg-[#333] px-1.5 py-0.5 rounded">×</span>
        </div>
        <div className="bg-[#222] text-white px-3 py-1.5 text-sm rounded-md border border-[#333] flex items-center gap-2">
          Impact (1)
          <span className="text-xs bg-[#333] px-1.5 py-0.5 rounded">×</span>
        </div>
        <div className="bg-[#222] text-white px-3 py-1.5 text-sm rounded-md border border-[#333] flex items-center gap-2">
          Date
        </div>
        <div className="bg-[#222] text-white px-3 py-1.5 text-sm rounded-md border border-[#333] flex items-center gap-2">
          Save Filters
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-[#111] sticky top-0">
            <tr className="text-left text-xs text-gray-400">
              <th className="px-3 py-2">TIME</th>
              <th className="px-3 py-2">COUNTRY</th>
              <th className="px-3 py-2">CURRENCY</th>
              <th className="px-3 py-2">IMPACT</th>
              <th className="px-3 py-2">EVENT NAME</th>
              <th className="px-3 py-2">ACTUAL</th>
              <th className="px-3 py-2">FORECAST</th>
              <th className="px-3 py-2">PREVIOUS</th>
            </tr>
          </thead>
          <tbody>
            {mockEvents.map((day, dayIndex) => (
              <Fragment key={dayIndex}>
                <tr className="bg-[#0a0a0a]">
                  <td
                    colSpan={8}
                    className="px-3 py-2 text-sm font-medium text-white"
                  >
                    {day.date}
                  </td>
                </tr>
                {day.events.map((event, eventIndex) => (
                  <motion.tr
                    key={eventIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * eventIndex }}
                    className="border-b border-gray-700 text-sm hover:bg-gray-800/50"
                  >
                    <td className="px-3 py-2 text-gray-400">{event.time}</td>
                    <td className="px-3 py-2">
                      <Flag country={event.country} size={20} />
                    </td>
                    <td className="px-3 py-2 text-white">{event.currency}</td>
                    <td className="px-3 py-2">
                      <span className="px-2 py-1 text-xs rounded-md bg-red-500/20 text-red-400">
                        {event.impact}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <div
                        className="group/event flex items-center gap-1.5 cursor-pointer"
                        onClick={() => {
                          console.log("Opening analysis for:", event.event);
                        }}
                      >
                        <Sparkles
                          size={14}
                          className="text-blue-400/0 group-hover/event:text-blue-400/100 transition-colors"
                        />
                        <span className="text-white group-hover/event:text-blue-400 transition-colors">
                          {event.event}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-white">{event.actual}</td>
                    <td className="px-3 py-2 text-gray-400">
                      {event.forecast}
                    </td>
                    <td className="px-3 py-2 text-gray-400">
                      {event.previous}
                    </td>
                  </motion.tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
