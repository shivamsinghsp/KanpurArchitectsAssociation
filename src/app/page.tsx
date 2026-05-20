import { HeroSection } from "@/components/home/HeroSection";
import { LeadershipShowcase } from "@/components/home/LeadershipShowcase";
import { AdBanner } from "@/components/home/AdBanner";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { CTASection } from "@/components/home/CTASection";
import { EventsCalendar } from "@/components/events/EventsGrid";

export default function Home() {
  return (
    <>
      <HeroSection />
      <LeadershipShowcase />
      <AdBanner />
      <WelcomeSection />
      <EventsCalendar standalone />
      <CTASection />
    </>
  );
}
