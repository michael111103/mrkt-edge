import { cn } from "@/lib/utils";

interface DataChartCardProps {
  title: string;
}

export default function DataChartCard({ title }: DataChartCardProps) {
  return (
    <figure
      className={cn(
        "relative w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-col items-center justify-center h-full">
        <figcaption className="text-sm font-medium text-center dark:text-white">
          {title}
        </figcaption>
      </div>
    </figure>
  );
}
