import React from "react";
import Footer from "./footer";

import { useState } from "react";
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

const Update20250418: React.FC = () => {
  const getLabelClasses = (type: string) => {
    switch (type) {
      case "New Feature":
        return "bg-black-500/20 text-purple-400 border border-purple-400/50";
      case "Improvement":
        return "bg-black-500/20 text-green-400 border border-green-400/50";
      case "Bug Fix":
        return "bg-black-500/20 text-red-400 border border-red-400/50";
      default:
        return "bg-black-500/20 text-gray-400 border border-gray-400/50";
    }
  };

  return (
    <div className="relative p-6 pt-14 w-full max-w-3xl border border-gray-700 rounded-lg shadow-md bg-black mb-12 font-sans">
      {/* Top-Left Label */}
      <span
        className={`absolute top-5 left-5 px-3 py-1 text-xs font-medium rounded bg-black border ${getLabelClasses(
          "New Feature"
        )}`}
      >
        New Feature
      </span>

      {/* Title & Date */}
      <h2 className="text-xl font-bold mb-6">
        🚨 Introducing MRKT VIEW — Your Entire Market Perspective, Reimagined.
      </h2>

      {/* Intro Paragraph */}
      <p className="text-gray-300 leading-relaxed text-base sm:text-md mb-6">
        Understanding markets shouldn&apos;t feel like decoding chaos.
        That&apos;s why we built MRKT VIEW — a powerful new dashboard that
        distills macro context, sentiment, capital flows, headlines, and asset
        trends into a single, intelligent interface.
      </p>

      <p className="text-gray-300 leading-relaxed text-base sm:text-md mb-6">
        Click on{" "}
        <a
          href="/home"
          className="text-purple-400 cursor-pointer hover:text-purple-300 transition-colors"
        >
          Home
        </a>{" "}
        in the navigation bar to access MRKT VIEW.
      </p>

      {/* Demo Video */}
      {/* <h3 className="text-lg font-semibold text-white mb-3">Watch the Demo</h3> */}
      <YouTubeVideoModal videoId="glTOBjLlXSc" title="🚨 MRKT VIEW demo!" />

      {/* List of Features */}
      <ul className="list-none space-y-6 text-base text-gray-300 mb-8">
        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            📈 Live Sentiment by Asset
          </span>
          <p>
            Track real-time investor sentiment for any asset you care about —
            from gold to tech stocks. Instantly gauge market mood and spot
            shifts in risk appetite.
          </p>
        </li>

        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            🗓️ Upcoming Economic Events, Decoded
          </span>
          <p>
            Never miss a key release again. View upcoming macro events and tap
            into MRKT AI&apos;s instant analysis to understand potential market
            impact.
          </p>
        </li>

        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            🧠 MRKT AI Sentiment Index
          </span>
          <p>
            Get a real-time score (0–100) that quantifies the emotional pulse of
            the market — from panic selling to euphoric rallies.
          </p>
        </li>

        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            🌐 Top Macro & Geopolitical Drivers
          </span>
          <p>
            MRKT AI reveals what&apos;s actually moving markets — interest
            rates, inflation shocks, policy headlines, and more — with live
            weights on each driver.
          </p>
        </li>

        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            🚀 Trending Assets, Identified Early
          </span>
          <p>
            Discover which assets are gaining momentum with unusual price
            action, volume surges, or growing attention — before the crowd
            catches on.
          </p>
        </li>

        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            📰 Headlines That Matter
          </span>
          <p>
            Cut through the noise with AI-curated summaries of the most
            important news shaping today&apos;s session.
          </p>
        </li>

        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            💵 Capital Flows Across the Globe
          </span>
          <p>
            See where money is moving — across sectors, ETFs, and geographies.
            Spot rotation trends and shifts in investor positioning in real
            time.
          </p>
        </li>
      </ul>

      {/* Closing Paragraph */}
      <p className="text-gray-300 leading-relaxed text-base sm:text-md mb-8">
        MRKT VIEW is available now to all Pro subscribers. Experience the future
        of market intelligence today.
      </p>

      {/* Image */}
      <img
        src="/updates/mrkt_view_dashboard.png"
        alt="MRKT VIEW Dashboard"
        className="w-full max-w-[1028px] h-auto rounded-lg mb-8"
      />

      <hr className="border-gray-700 w-full mb-6" />

      {/* "For More Info" & Social Media Logos */}
      <Footer />
    </div>
  );
};

export default Update20250418;
