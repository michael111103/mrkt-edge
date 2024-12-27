import { Sparkles } from "lucide-react";
import React from "react";

interface EconomicSummaryProps {
  title: string;
  content: React.ReactNode;
  className?: string;
}

const EconomicSummaryMock = ({
  title,
  content,
  className,
}: EconomicSummaryProps) => {
  return (
    <div className={`h-[200px] w-[300px] backdrop-blur-xl ${className}`}>
      <div className="bg-gradient-to-br from-purple-500/60 via-indigo-500/60 to-blue-500/60 rounded-lg border-2 border-[#111] p-4 shadow-xl">
        <div className="flex items-center gap-2 mb-1">
          <div className="relative">
            <div className="absolute inset-0 animate-pulse bg-violet-500/30 rounded-full blur-sm" />
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-yellow-500 relative" />
          </div>
          <h3 className="text-lg md:text-lg font-semibold text-white">
            {title}
          </h3>
        </div>
        <div className="flex text-left bg-black/60 p-2 md:p-4 rounded-lg border border-purple-400/30">
          <p className="text-sm text-gray-200 leading-relaxed">{content}</p>
        </div>
      </div>
    </div>
  );
};

export default EconomicSummaryMock;
