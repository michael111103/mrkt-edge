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
  const thumbnail = thumbnailUrl || `/updates/trump_tracker_dashboard.png`;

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

const Update20250515: React.FC = () => {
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
        🇺🇸 Introducing Trump Tracker — New Edge for Market Volatility.
      </h2>

      {/* Intro Paragraph */}
      <p className="text-gray-300 leading-relaxed text-base sm:text-md mb-6">
        Political events can move markets in an instant — and no figure triggers
        market reactions like Trump. That&apos;s why we built the Trump Tracker
        — your new real-time feature for monitoring Trump&apos;s schedule,
        headlines, and potential impact on market volatility.
      </p>

      <p className="text-gray-300 leading-relaxed text-base sm:text-md mb-6">
        Click on{" "}
        <span
          className="text-purple-400 cursor-pointer"
          onClick={() =>
            navigate({ to: "/calendar", search: { tab: "trump" } })
          }
        >
          Trump Tracker
        </span>{" "}
        in the Calendar navigation bar to access the Trump Tracker.
      </p>

      {/* Demo Video */}
      <YouTubeVideoModal
        videoId="OlQtKMIDOfg"
        title="🚨 New Trump Tracker: Stay Ahead of Market Volatility"
      />

      {/* List of Features */}
      <ul className="list-none space-y-6 text-base text-gray-300 mb-8">
        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            📊 Trump Calendar Volatility Probability
          </span>
          <p>
            Instantly see the probability of market volatility based on
            Trump&apos;s daily schedule — from press briefings to major
            speeches. Stay one step ahead of potential market-moving events.
          </p>
        </li>

        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            🗓️ Full Daily Schedule
          </span>
          <p>
            Get a complete view of Trump&apos;s planned events, appearances, and
            meetings each day — updated live as the schedule evolves. The
            schedule refreshes daily at midnight Eastern Time, or sooner if
            released through social media. Calendar operations are based in the
            U.S.
          </p>
        </li>

        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            📰 Trump&apos;s Official Market Headlines
          </span>
          <p>
            Track every major headline, statement, or announcement from Trump
            that could spark volatility across equities, forex, gold, and
            beyond.
          </p>
        </li>
      </ul>

      {/* Closing Paragraph */}
      <p className="text-gray-300 leading-relaxed text-base sm:text-md mb-8">
        Whether it's a press conference, a rally speech, or an unexpected
        comment, MRKT keeps you plugged into the political catalysts that matter
        most. Trump Tracker is now live for all Pro subscribers inside MRKT.
      </p>

      {/* Image */}
      {/* <img
        src="/updates/trump_tracker_dashboard.png"
        alt="Trump Tracker Dashboard"
        className="w-full max-w-[1028px] h-auto rounded-lg mb-8"
      /> */}
    </div>
  );
};

export default Update20250515;
