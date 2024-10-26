import { TypewriterEffect } from "@/components/TypewriterEffect";
import { DataSourceSection as DataSourceSectionContent } from "@/components/landing/features/data-source-section/DataSourceSection";

export default function DataSourceSection() {
  return (
    <div>
      <div className="relative flex h-[250px] w-full items-center justify-center overflow-hidden rounded-lg bg-background md:shadow-xl">
        <p className="text-center text-5xl font-medium tracking-tighter text-black dark:text-white">
          <TypewriterEffect text="Your Edge in the MRKT" delay={200} />
        </p>
      </div>
      <div className="flex justify-center">
        <DataSourceSectionContent />
      </div>
    </div>
  );
}
