import { Brain, Copy } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedList } from "@/components/ui/animated-list";

export const HeadlinesMock = () => {
  const mockHeadlines = [
    {
      id: "1",
      time: "1 minute ago",
      text: "POWELL: WE WILL DO WHAT WE BELIEVE IS THE RIGHT THING, BUT NEED TO SEE HOW THIS PLAYS OUT",
    },
    {
      id: "2",
      time: "2 minutes ago",
      text: "POWELL: TOO EARLY TO REACH JUDGMENTS ON EFFECT OF TRUMP POLICIES",
    },
    {
      id: "3",
      time: "2 minutes ago",
      text: "POWELL: RAISING RATES IS NOT OUR PLAN",
    },
    {
      id: "4",
      time: "3 minutes ago",
      text: "POWELL: WE ARE AIMING FOR 2% INFLATION, NOT APPROPRIATE TO UNDERSHOOT ON THAT",
    },
    {
      id: "5",
      time: "4 minutes ago",
      text: "POWELL: CAN BE CAREFUL ABOUT CUTTING RATES",
    },
    {
      id: "6",
      time: "4 minutes ago",
      text: "POWELL: MINDFUL OF RISKS WE GO TOO FAR, TOO FAST",
    },
    {
      id: "7",
      time: "5 minutes ago",
      text: "POWELL: IF DATA LET US GO SLOWER, THAT'S A SMART THING",
    },
    {
      id: "8",
      time: "5 minutes ago",
      text: "POWELL: FED NEEDS TO LOOK AT NET EFFECT OF ANY NEW POLICIES",
    },
  ].reverse();

  return (
    <div className="p-6 h-full mt-16">
      <div className="flex items-center justify-between mb-2">
        <div className="flex flex-row items-center bg-red-500/20 px-3 rounded-full gap-2">
          <motion.div
            animate={{ opacity: [0.5, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-red-500"
          />
          <p className="text-md text-white font-light">Live</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" disabled />
              <div className="w-9 h-5 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-400"></div>
            </label>
            <span className="text-sm text-white">AI highlights</span>
          </div>
        </div>
      </div>

      <div className="relative h-[calc(100%-60px)] overflow-hidden">
        <div className="absolute left-[15px] top-0 bottom-0 w-px bg-gray-200"></div>
        <AnimatedList>
          {mockHeadlines.map((headline) => (
            <div key={headline.id} className="relative pl-6 mb-2">
              <div className="absolute left-[10px] w-[11px] h-[11px] rounded-full bg-white"></div>
              <div className="ml-6 p-2 rounded-lg hover:bg-gray-800">
                <div className="text-sm text-gray-400 mb-1">
                  {headline.time}
                </div>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-gray-400 text-sm flex-1 hover:text-white">
                    {headline.text}
                  </p>
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-white opacity-50 hover:opacity-100 flex-shrink-0 cursor-pointer" />
                    <Copy className="w-5 h-5 text-white opacity-50 hover:opacity-100 flex-shrink-0 cursor-pointer" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </AnimatedList>
      </div>
    </div>
  );
};
