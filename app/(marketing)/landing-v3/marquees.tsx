import { Marquee } from "@/components/magicui/marquee";
import { motion } from "framer-motion";

const press = [
  {
    name: "Reuters",
    url: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Reuters_Logo.svg",
  },
  // {
  //   name: "LSE Group",
  //   url: "https://upload.wikimedia.org/wikipedia/commons/b/b2/LSE_Group_logo.svg",
  // },
  {
    name: "NASDAQ",
    url: "https://upload.wikimedia.org/wikipedia/commons/8/87/NASDAQ_Logo.svg",
  },
  {
    name: "CME Group",
    url: "https://upload.wikimedia.org/wikipedia/commons/f/f0/CME_Group_Logo.svg",
  },
];

export function MarqueeSection() {
  return (
    <motion.section
      id="press"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="py-14">
        <div className="container mx-auto px-4 md:px-8">
          <h3 className="text-center text-sm font-semibold text-gray-500">
            DATA POWERED BY
          </h3>
          <div className="relative mt-6 overflow-hidden">
            <Marquee className="max-w-full [--duration:40s]">
              {press.map((logo, idx) => (
                <img
                  key={idx}
                  src={logo.url}
                  className="mt-6 h-8 w-50 px-2 dark:brightness-0 dark:invert"
                  alt={`${logo.name} logo`}
                />
              ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 h-full w-1/3 bg-gradient-to-r from-background"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 h-full w-1/3 bg-gradient-to-l from-background"></div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
