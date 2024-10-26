import Marquee from "@/components/magicui/marquee";
import DataChartCard from "./DataChartCard";
import {
  DataChartsTypesFirstRow,
  DataChartsTypesSecondRow,
} from "./DataChartsConstants";

export function DataCharts() {
  return (
    <div className="relative flex h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-background md:shadow-xl">
      <Marquee pauseOnHover className="[--duration:20s]">
        {DataChartsTypesFirstRow.map((type) => (
          <DataChartCard key={type} title={type} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {DataChartsTypesSecondRow.map((type) => (
          <DataChartCard key={type} title={type} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white dark:from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white dark:from-background"></div>
    </div>
  );
}
