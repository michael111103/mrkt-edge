import ClientSection from "@/components/landing/client-section";
import CallToActionSection from "@/components/landing/cta-section";
import HeroSection from "@/components/landing/hero-section";
import PricingSection from "@/components/landing/pricing-section";
import Particles from "@/components/magicui/particles";
import { SphereMask } from "@/components/magicui/sphere-mask";

export default async function Page() {
  return (
    <div className="h-screen overflow-y-auto overflow-x-hidden">
      <HeroSection />
      {/* <ClientSection /> */}
      {/* <SphereMask /> */}
      {/* <PricingSection />
      <CallToActionSection /> */}
      <Particles
        className="absolute inset-0 -z-10"
        quantity={80}
        ease={70}
        size={0.5}
        staticity={30}
        color={"#ffffff"}
      />
    </div>
  );
}
