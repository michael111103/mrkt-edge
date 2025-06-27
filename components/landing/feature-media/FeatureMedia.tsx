import Image from "next/image";

export interface Feature {
  id: string;
  title: string;
  tab: string;
  description: string;
  image: string;
  video?: string;
  gif?: string;
}

export default function FeatureMedia({
  feature,
  activeFeature,
  index,
  isMobile,
}: {
  feature: Feature;
  activeFeature: number;
  index: number;
  isMobile: boolean;
}) {
  const isActive = activeFeature === index;

  if (feature.video) {
    return (
      <video
        muted
        playsInline
        loop
        preload="auto"
        autoPlay={isActive}
        className="w-full h-full object-cover bg-background"
        poster={feature.image}
        controls={false}
        ref={(el) => {
          if (!el) return;

          if (isActive) {
            // Force load the video first
            el.load();
            
            const play = () => {
              el.currentTime = 0;
              el.play().catch((err) => {
                console.warn("Autoplay blocked:", err);
                // On mobile, show poster if autoplay fails
                el.load();
              });
            };

            // Small delay to ensure video is loaded
            setTimeout(() => {
              if (el.readyState >= 2) {
                play();
              } else {
                el.addEventListener("loadeddata", play, { once: true });
              }
            }, 100);
          } else {
            el.pause();
          }
        }}
      >
        <source src={feature.video} type="video/mp4" />
      </video>
    );
  }

  // fallback for non-video features
  return (
    <img
      src={feature.image}
      alt={feature.title}
      className="w-full h-full object-cover"
    />
  );
}
