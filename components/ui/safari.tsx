import { cn } from "@/lib/utils";

interface SafariProps extends React.HTMLAttributes<HTMLDivElement> {
  url: string;
  children: React.ReactNode;
}

export default function Safari({
  url,
  children,
  className,
  ...props
}: SafariProps) {
  return (
    <div
      className={cn("rounded-xl overflow-hidden shadow-xl", className)}
      {...props}
    >
      {/* Safari Browser Chrome */}
      <div className="bg-[#1D1D1D] px-4 py-2 flex items-center gap-2 border-t border-l border-r border-[#333]">
        {/* Window Controls */}
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
          <div className="w-3 h-3 rounded-full bg-[#28C840]" />
        </div>

        {/* URL Bar */}
        <div className="ml-4 flex-1 flex justify-center ">
          <div className="bg-[#1D1D1D] rounded-md px-3 py-1 text-xs text-muted-foreground/90 flex items-center gap-2 w-fit">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-3 h-3"
            >
              <path
                fillRule="evenodd"
                d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z"
                clipRule="evenodd"
              />
            </svg>
            {url}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-[#1D1D1D] border-b border-l border-r border-[#333]">
        {children}
      </div>
    </div>
  );
}
