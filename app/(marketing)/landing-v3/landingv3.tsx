import { SiteHeaderV2 } from "../landing-v2/site-headerv2";
import { Hero } from "./hero";
import { MarqueeSection } from "./marquees";
import TestimonialsSection from "./testimonials";
import ProblemSection from "./problem-section";
import FeaturesSection from "./features";

const LandingV2 = () => {
  return (
    <div className="h-screen overflow-y-auto overflow-x-hidden">
      <SiteHeaderV2 />
      <Hero />
      <MarqueeSection />
      <div className="mt-24 mb-24 mx-24">
        <TestimonialsSection />
      </div>
      <div className="mt-24 mb-24 mx-24">
        <ProblemSection />
      </div>
      <div className="mt-24 mb-24 mx-24">
        <FeaturesSection />
      </div>
    </div>
  );
};

export default LandingV2;
