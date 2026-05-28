import { HeroSection } from "@/components/home/HeroSection";
import { FounderShowcase } from "@/components/home/FounderShowcase";
import { LeadershipShowcase } from "@/components/home/LeadershipShowcase";
import { AdBanner } from "@/components/home/AdBanner";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { VisionaryArchitects } from "@/components/home/VisionaryArchitects";
import { CTASection } from "@/components/home/CTASection";
import { EventsCalendar } from "@/components/events/EventsGrid";
import { connectToDatabase } from "@/lib/db";
import Event from "@/models/Event";
import Founder from "@/models/Founder";
import { getActiveAdsForPage } from "@/app/actions/adActions";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const ads = await getActiveAdsForPage('homepage');
  
  let serializedEvents = [];
  let serializedFounders = [];
  try {
    await connectToDatabase();
    
    // Fetch Events
    const dbEvents = await Event.find().sort({ date: 1 }).lean();
    serializedEvents = JSON.parse(JSON.stringify(dbEvents));
    
    // Fetch active founders
    const dbFounders = await Founder.find({ isActive: true }).sort({ order: 1 }).lean();
    serializedFounders = JSON.parse(JSON.stringify(dbFounders));
  } catch (error) {
    console.error("Failed to fetch data for homepage:", error);
  }

  return (
    <>
      <HeroSection />
      <FounderShowcase founders={serializedFounders} />
      <LeadershipShowcase />
      <AdBanner ads={ads} />
      <WelcomeSection />
      <VisionaryArchitects />
      <CTASection />
      <EventsCalendar events={serializedEvents} standalone />
    </>
  );
}
