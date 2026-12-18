import { HeroSection } from "@/components/HeroSection";
import { ChannelsSection } from "@/components/ChannelsSection";
import { StepperShowcaseSections } from "@/components/StepperShowcaseSections";
import { FeaturesSection } from "@/components/FeaturesSection";
import { PricingAndFaqSection } from "@/components/PricingAndFaqSection";

export default function HomePage() {
  return (
    <div className="mk-main">
      <HeroSection />
      <ChannelsSection />
      <StepperShowcaseSections group="top" />
      <FeaturesSection />
      <StepperShowcaseSections group="bottom" />
      <PricingAndFaqSection />
    </div>
  );
}
