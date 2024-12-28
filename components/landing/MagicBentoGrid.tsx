import { CalendarIcon, FileTextIcon } from "@radix-ui/react-icons";
import { BellIcon, Share2Icon } from "lucide-react";

import { cn } from "@/lib/utils";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import DataPredictionMock from "@/components/mocks/DataPredictionMock";
import HeadlineAnalysisMock from "@/components/mocks/HeadlineAnalysisMock";
import { HeadlinesMock } from "@/components/mocks/HeadlinesMock";

const features = [
  {
    Icon: FileTextIcon,
    name: "Data Predictions With Min/Max Estimates",
    description:
      "AI predictions based on statistical deviations and market conditions",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute inset-0 w-full h-full -z-10">
        <DataPredictionMock />
      </div>
    ),
  },
  {
    Icon: BellIcon,
    name: "Market Headlines",
    description:
      "Real-time market headlines with AI-driven asset impact analysis.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2 relative overflow-hidden",
    background: (
      <div className="absolute inset-0 w-full h-full">
        <div className="w-full h-full -z-20">
          <HeadlinesMock />
        </div>
        <div className="absolute top-[60%] -translate-y-1/2 right-4 w-[280px] h-[200px] transition-all duration-300 ease-out group-hover:scale-110 z-10">
          <HeadlineAnalysisMock headline="POWELL: CAN BE CAREFUL ABOUT CUTTING RATES" />
        </div>
      </div>
    ),
  },
  {
    Icon: CalendarIcon,
    name: "AI-Powered Economic Calendar",
    description:
      "Every economic event analyzed by AI in real-time. Get instant insights on market impact and trading opportunities",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2",
    background: <div className="absolute inset-0" />,
  },
  {
    Icon: CalendarIcon,
    name: "Market Calendar",
    description: "Track important market events and dates.",
    className: "col-span-3 lg:col-span-1",
    href: "#",
    cta: "Learn more",
    background: (
      <div>test</div>
      //   <Calendar
      //     mode="single"
      //     selected={new Date()}
      //     className="absolute right-0 top-10 origin-top rounded-md border transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)] group-hover:scale-105"
      //   />
    ),
  },
];

export default function MagicBentoGrid() {
  return (
    <div className="container py-10">
      <BentoGrid>
        {features.map((feature, idx) => (
          <BentoCard key={idx} {...feature} />
        ))}
      </BentoGrid>
    </div>
  );
}
