import { HeroSection } from "@/components/home/HeroSection";
import { BrandSlider } from "@/components/home/BrandSlider";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { CTASection } from "@/components/home/CTASection";
import { EventsCalendar } from "@/components/events/EventsGrid";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandSlider />
      <WelcomeSection />
      <EventsCalendar standalone />
      <CTASection />
    </>
  );
}
