import React, { useState } from "react";
import { Play, Zap, Eye, Heart } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface VideoModalProps {
  videoSrc: string;
  title: string;
  thumbnailUrl?: string;
}

function VideoModal({ videoSrc, title, thumbnailUrl }: VideoModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        className="relative cursor-pointer group rounded-lg overflow-hidden mb-8 border border-gray-700 shadow-[0_0_15px_rgba(138,75,175,0.2)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(138,75,175,0.4)]"
        onClick={() => setIsOpen(true)}
      >
        <div className="aspect-video w-full max-w-2xl mx-auto">
          <video
            src={videoSrc}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            muted
            loop
            onMouseEnter={(e) => (e.target as HTMLVideoElement).play()}
            onMouseLeave={(e) => (e.target as HTMLVideoElement).pause()}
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
        <DialogContent className="sm:max-w-4xl bg-black border border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-white">{title}</DialogTitle>
          </DialogHeader>
          <div className="aspect-video w-full">
            <video
              src={videoSrc}
              title={title}
              className="w-full h-full"
              controls
              autoPlay
            />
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

const Update20250625: React.FC = () => {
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
        🔥 MRKT Trader Alerts — Enhanced Community Intelligence
      </h2>

      {/* Intro Paragraph */}
      <p className="text-gray-300 leading-relaxed text-base sm:text-md mb-6">
        3+ reactions required for &quot;hot&quot; status — reducing noise and
        focusing on truly significant market events. Only the most impactful,
        community-validated news gets flagged. The collective wisdom of traders
        now works harder to surface only the most impactful market intelligence.
      </p>
      <ul className="list-none space-y-4 text-base text-gray-300 mb-8">
        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            🔥 Enhanced Visual Indicators
          </span>
          <p>
            Orange theming, flame icons, and &quot;HOT&quot; badges make it
            instantly clear which headlines have strong community validation.
          </p>
        </li>

        <li className="flex flex-col">
          <span className="text-md font-semibold text-white mb-1">
            ⚡ Real-Time Updates
          </span>
          <p>
            Watch headlines dynamically update as they gain community validation
            and cross the 3-reaction threshold.
          </p>
        </li>
      </ul>

      {/* Video Preview */}
      <VideoModal
        videoSrc="/features/mrkt_trader_alerts.mp4"
        title="MRKT Trader Alerts — Enhanced Community Intelligence"
      />

      {/* Features List */}

      {/* How to Use Section */}
      <div className="bg-gray-800/30 border border-gray-700 rounded-lg p-4 mb-6">
        <h3 className="text-lg font-semibold text-white mb-3">Quick Guide</h3>
        <ul className="list-none space-y-3 text-gray-300">
          <li className="flex items-start gap-3">
            <span className="text-white mt-0.5">•</span>
            <div>
              <span className="text-white font-medium">
                Toggle &quot;MRKT Trader Alerts&quot;
              </span>{" "}
              to view hot headlines only
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-white mt-0.5">•</span>
            <div>
              <span className="text-white font-medium">
                React to significant headlines
              </span>{" "}
              to help the community
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-white mt-0.5">•</span>
            <div>
              <span className="text-white font-medium">
                Look for orange flame indicators
              </span>{" "}
              on 3+ reaction headlines
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Update20250625;
