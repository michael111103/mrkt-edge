import { IntroSectionV2 } from "./intro-sectionv2";
import FeatureShowcaseV2 from "./FeatureShowcasev2";
import { SiteHeaderV2 } from "./site-headerv2";
import Testimonials from "../testimonials/testimonials";
import PricingSection from "../landing/pricing/PricingSection";

import FAQSectionV2 from "./FAQSectionv2";
import { FooterV2 } from "./Footerv2";
import ContactSection from "./ContactSection";
import ProblemSection from "../landing/problem-section";

const LandingV2 = () => {
  return (
    <div className="h-screen overflow-y-auto overflow-x-hidden">
      <SiteHeaderV2 />
      <IntroSectionV2 />
      <FeatureShowcaseV2 />
      <div className="-mt-[440px] mb-52">
        <ProblemSection />
      </div>
      <div className="mb-52">
        <Testimonials />
      </div>
      <PricingSection />
      <FAQSectionV2 />

      <div className="mt-24">
        <ContactSection />
      </div>
      <FooterV2 />
    </div>
  );
};

export default LandingV2;
