import { SiteHeaderV2 } from "../landing-v2/site-headerv2";
import { Hero } from "./hero";
import { MarqueeSection } from "./marquees";
import TestimonialsSection from "./testimonials";
import ProblemSection from "./problem-section";
import FeaturesSection from "./features";
import { AnimatedNotifications } from "./notification";
import PricingSection from "./pricing";
import FAQSection from "@/components/landing/faq-section";
import ContactSection from "./contact";
import { CallToAction } from "@/components/landing/call-to-action";
import SubscribeSection from "./subscribe";
import Footer from "./footer";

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
      <div className="mt-24 mb-24 mx-24">
        <div className="flex flex-col-reverse lg:flex-row justify-center items-center">
          <div>
            <div className="flex justify-center items-center relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/iphone.png"
                alt="iPhone"
                className="w-[320px] h-auto"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <AnimatedNotifications />
              </div>
            </div>
          </div>
          <div className="text-center lg:text-left p-8 lg:p-0 lg:w-[500px] lg:h-[500px]">
            <h1 className="pl-8 text-4xl text-primary font-medium tracking-wider uppercase">
              Real-time Notifications
            </h1>
            <p className="text-white lg:ml-8 pb-8">
              Never miss a{" "}
              <span className="text-purple-400">market-moving headline</span>{" "}
              again
            </p>
            <p className="text-gray-400 lg:ml-8 md:w-[400px]">
              Get instant alerts on mobile and desktop to stay ahead of breaking
              news and key market shifts.
            </p>
          </div>
        </div>
      </div>

      <PricingSection />
      <FAQSection />
      <ContactSection />
      <CallToAction />
      <SubscribeSection />
      <Footer />
    </div>
  );
};

export default LandingV2;
