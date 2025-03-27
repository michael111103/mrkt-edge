"use client";
import React, { useState, useEffect, useRef } from "react";
import { SiteHeader } from "@/components/site-header";
import { useRouter } from "next/navigation";
import Update20250313 from "./2025-03-13";
import Update20250625 from "./2025-06-25";
import Update20250418 from "./2025-04-18";
import Update20250511 from "./2025-05-11";
import Update20250515 from "./2025-05-15";

const updates = [
  { id: 4, date: "June 25, 2025", component: <Update20250625 /> },
  { id: 3, date: "May 11, 2025", component: <Update20250511 /> },
  { id: 2, date: "April 27, 2025", component: <Update20250515 /> },
  { id: 1, date: "April 18, 2025", component: <Update20250418 /> },
  { id: 0, date: "March 13, 2025", component: <Update20250313 /> },
];

const Changelog: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);
  const sidebarRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let visibleSection = activeIndex;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionsRef.current.findIndex(
              (el) => el === entry.target
            );
            if (index !== -1) {
              visibleSection = index;
            }
          }
        });
        setActiveIndex(visibleSection);
      },
      { threshold: 0.6 } // 60% of section must be visible to highlight
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToUpdate = (index: number) => {
    sectionsRef.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setActiveIndex(index);
  };

  const router = useRouter();

  const handleNavigate = (href: string) => {
    router.push(`/${href}`);
  };

  return (
    <div>
      <SiteHeader onNavigate={handleNavigate} />
      <div className="bg-black text-white min-h-screen flex flex-col md:flex-row p-6 w-full max-w-screen overflow-hidden">
        {/* Sidebar (Hidden on Mobile) */}
        <div className="hidden md:flex w-64 fixed left-0 top-1/2 transform -translate-y-1/2 flex-col items-center space-y-4">
          {updates.map((update, index) => (
            <p
              key={update.id}
              ref={(el) => (sidebarRefs.current[index] = el)}
              className={`text-xs transition-all duration-300 cursor-pointer whitespace-nowrap ${
                index === activeIndex
                  ? "text-white font-bold"
                  : "opacity-50 text-gray-400"
              }`}
              onClick={() => scrollToUpdate(index)}
            >
              {update.date}
            </p>
          ))}
        </div>

        {/* Content */}
        <div className="w-full md:w-[75%] md:ml-64 space-y-12 pt-20">
          {updates.map((update, index) => (
            <div
              key={update.id}
              ref={(el) => (sectionsRef.current[index] = el)}
              className="pb-24"
            >
              {update.component}
            </div>
          ))}
        </div>

        {/* Mobile Floating Date Display */}
        <div className="md:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-900 px-4 py-2 rounded-lg text-gray-300 text-xs">
          {updates[activeIndex]?.date}
        </div>
      </div>
    </div>
  );
};

export default Changelog;
