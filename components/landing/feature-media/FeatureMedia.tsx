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
  const shouldShowGifFallback = feature.video && isMobile;
  const shouldShowVideo = feature.video && !isMobile;
  console.log(feature.gif);
  if (shouldShowGifFallback) {
    return (
      <Image
        unoptimized
        src={feature.gif || ""}
        alt={feature.title}
        className="w-full h-full object-cover"
        width={400}
        height={400}
      />
    );
  }

  if (shouldShowVideo) {
    return (
      <video
        muted
        playsInline
        loop
        preload="metadata"
        className="w-full h-full object-cover bg-background"
        poster={feature.image}
        ref={(el) => {
          if (!el) return;

          if (isActive) {
            const play = () =>
              el.play().catch((err) => {
                console.warn("Autoplay blocked:", err);
                document.addEventListener(
                  "click",
                  () => el.play().catch(() => {}),
                  { once: true }
                );
              });

            if (el.readyState >= 2) {
              play();
            } else {
              el.addEventListener("loadeddata", play);
            }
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
