import { HeroSection } from "@/components/home/HeroSection";
import { LeadershipShowcase } from "@/components/home/LeadershipShowcase";
import { BrandSlider } from "@/components/home/BrandSlider";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { CTASection } from "@/components/home/CTASection";
import { EventsCalendar } from "@/components/events/EventsGrid";

export default function Home() {
  return (
    <>
      <HeroSection />
      <LeadershipShowcase />
      <BrandSlider />
      <WelcomeSection />
      <EventsCalendar standalone />
      <CTASection />
    </>
  );
}
