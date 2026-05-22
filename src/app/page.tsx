import { HeroSection } from "@/components/home/HeroSection";
import { LeadershipShowcase } from "@/components/home/LeadershipShowcase";
import { AdBanner } from "@/components/home/AdBanner";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { VisionaryArchitects } from "@/components/home/VisionaryArchitects";
import { CTASection } from "@/components/home/CTASection";
import { EventsCalendar } from "@/components/events/EventsGrid";
import { connectToDatabase } from "@/lib/db";
import Event from "@/models/Event";
import { getActiveAdsForPage } from "@/app/actions/adActions";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const ads = await getActiveAdsForPage('homepage');
  
  let serializedEvents = [];
  try {
    await connectToDatabase();
    const dbEvents = await Event.find().sort({ date: 1 }).lean();
    serializedEvents = JSON.parse(JSON.stringify(dbEvents));
  } catch (error) {
    console.error("Failed to fetch events for calendar:", error);
  }

  return (
    <>
      <HeroSection />
      <LeadershipShowcase />
      <AdBanner ads={ads} />
      <WelcomeSection />
      <VisionaryArchitects />
      <CTASection />
      <EventsCalendar events={serializedEvents} standalone />
    </>
  );
}
