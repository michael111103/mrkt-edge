import React, { useState } from "react";
import Footer from "./footer";
import { Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface YouTubeVideoProps {
  videoId: string;
  title: string;
  thumbnailUrl?: string;
}

function YouTubeVideoModal({
  videoId,
  title,
  thumbnailUrl,
}: YouTubeVideoProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Generate thumbnail URL if not provided
  const thumbnail =
    thumbnailUrl || `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <>
      <div
        className="relative cursor-pointer group rounded-lg overflow-hidden mb-8 border border-gray-700 shadow-[0_0_15px_rgba(138,75,175,0.2)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(138,75,175,0.4)]"
        onClick={() => setIsOpen(true)}
      >
        <div className="aspect-video w-full max-w-2xl mx-auto">
          <img
            src={thumbnail || "/placeholder.svg"}
            alt={`${title} thumbnail`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-purple-800/40 backdrop-blur-sm rounded-full p-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-purple-700/60">
            <Play className="w-12 h-12 text-white fill-white" />
          </div>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-6">
          <h3 className="text-white font-semibold text-lg">{title}</h3>
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-3xl bg-black border border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-white">{title}</DialogTitle>
          </DialogHeader>
          <div className="aspect-video w-full">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=${
                isOpen ? 1 : 0
              }`}
              title={title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

const getLabelClasses = (type: string) => {
  switch (type) {
    case "Update":
      return "border-blue-500 text-blue-500";
    case "New":
      return "border-green-500 text-green-500";
    case "Fix":
      return "border-red-500 text-red-500";
    default:
      return "border-gray-500 text-gray-500";
  }
};

const Update20250511: React.FC = () => {
  return (
    <div className="relative p-6 pt-14 w-full max-w-3xl border border-gray-700 rounded-lg shadow-md bg-black mb-12 font-sans">
      {/* Top-Left Label */}
      <span
        className={`absolute top-5 left-5 px-3 py-1 text-xs font-medium rounded bg-black border ${getLabelClasses(
          "Update"
        )}`}
      >
        Update
      </span>

      {/* Title */}
      <h2 className="text-xl font-bold mb-6">
        💱 MRKT FX Dashboard — Major Upgrade Now Live
      </h2>

      {/* Intro Paragraph */}
      <p className="text-gray-300 leading-relaxed text-base sm:text-md mb-6">
        Our new FX Dashboard brings the full power of MRKT AI to the currencies
        market. Whether you&apos;re trading the dollar, watching gold, or
        monitoring central bank decisions — you now have a real-time,
        intelligent edge at your fingertips.
      </p>

      {/* Video Preview */}
      <YouTubeVideoModal
        videoId="Fp1gEkRUf4w"
        title="MRKT FX Dashboard — Major Upgrade Now Live"
      />

      {/* Features List */}
      <ul className="list-none space-y-6 text-base text-gray-300 mb-8">
        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            📊 Currency Market Summary
          </span>
          <p>
            See a real-time summary for each major currency. Get intraday bias
            (bullish, bearish, neutral), key macro context, and direct insight
            into what&apos;s driving price action — from interest rate decisions
            to commodity shifts.
          </p>
        </li>

        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            🧠 MRKT AI Breakdowns on Every Module
          </span>
          <p>
            Every section now includes our AI-powered breakdowns. Instantly
            understand why the dollar is slightly bullish, why CAD is under
            pressure, or why AUD is reacting to commodity prices — all in one
            glance.
          </p>
        </li>

        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            🏦 Global Central Bank Insights
          </span>
          <p>
            Track stances, tones, and upcoming risks from every major central
            bank — including the Fed, BoJ, ECB, BoC, SNB and more. Tap the MRKT
            Brain for real-time event analysis ahead of decisions like rate
            hikes or inflation forecasts.
          </p>
        </li>

        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            🇺🇸 Trump Tracker Integration
          </span>
          <p>
            Trump headlines now flow directly into the FX dashboard. From tariff
            tweets to closed-door meetings, we track every move and show you the
            potential volatility it creates — all in one place.
          </p>
        </li>
      </ul>

      {/* Closing Paragraph */}
      <p className="text-gray-300 leading-relaxed text-base sm:text-md mb-8">
        This isn&apos;t just an upgrade — it&apos;s a complete reimagination of
        how to trade global currencies. Powered by MRKT AI, the FX Dashboard
        turns real-time noise into clear, actionable intelligence. Now live for
        all Pro subscribers.
      </p>

      <hr className="border-gray-700 w-full mb-6" />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Update20250511;
