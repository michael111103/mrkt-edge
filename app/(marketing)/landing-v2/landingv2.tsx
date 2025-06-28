import { IntroSectionV2 } from "./intro-sectionv2";
import FeatureShowcaseV2 from "./FeatureShowcasev2";
import { SiteHeaderV2 } from "./site-headerv2";

import FAQSectionV2 from "./FAQSectionv2";
import { FooterV2 } from "./Footerv2";
import ContactSection from "./ContactSection";
import ProblemSectionV2 from "./ProblemSectionv2";
import TestimonialCarousel from "./TestimoninalCarousel";
import PricingSection from "@/components/landing/pricing/PricingSection";
import { CallToAction } from "@/components/landing/call-to-action";
import { EmailSignupSection } from "./EmailSignupSection";
import { PressSection } from "@/components/landing/press-section";

const LandingV2 = () => {
  return (
    <div className="h-screen overflow-y-auto overflow-x-hidden">
      <SiteHeaderV2 />
      <IntroSectionV2 />
      <div className="mt-24">
        <PressSection />
      </div>
      <div className="mb-52">
        <TestimonialCarousel />
      </div>
      <div className="mb-48">
        <ProblemSectionV2 />
      </div>
      <FeatureShowcaseV2 />

      <div className="mt-[-300px]">
        <PricingSection />
      </div>
      <FAQSectionV2 />

      <div className="mt-24">
        <ContactSection />
      </div>

      <div className="mb-14">
        <CallToAction />
      </div>

      <EmailSignupSection />

      <FooterV2 />
    </div>
  );
};

export default LandingV2;
