import { HeroSection } from "@/components/home/HeroSection";
import { FounderShowcase } from "@/components/home/FounderShowcase";
import { LeadershipShowcase } from "@/components/home/LeadershipShowcase";
import { AdBanner } from "@/components/home/AdBanner";
import dynamic from 'next/dynamic';

const WelcomeSection = dynamic(() => import("@/components/home/WelcomeSection").then(mod => mod.WelcomeSection));
const VisionaryArchitects = dynamic(() => import("@/components/home/VisionaryArchitects").then(mod => mod.VisionaryArchitects));
const CTASection = dynamic(() => import("@/components/home/CTASection").then(mod => mod.CTASection));
const EventsCalendar = dynamic(() => import("@/components/events/EventsGrid").then(mod => mod.EventsCalendar));
import { connectToDatabase } from "@/lib/db";
import Event from "@/models/Event";
import Founder from "@/models/Founder";
import { getActiveAdsForPage } from "@/app/actions/adActions";

export const revalidate = 300;

export default async function Home() {
  const ads = await getActiveAdsForPage('homepage');
  
  let serializedEvents: any[] = [];
  let serializedFounders: any[] = [];
  try {
    await connectToDatabase();
    
    // Fetch Events
    const dbEvents = await Event.find().sort({ date: 1 }).lean();
    serializedEvents = dbEvents.map(e => ({ ...e, _id: e._id.toString(), date: e.date?.toISOString(), createdAt: e.createdAt?.toISOString(), updatedAt: e.updatedAt?.toISOString() }));
    
    // Fetch active founders
    const dbFounders = await Founder.find({ isActive: true }).sort({ order: 1 }).lean();
    serializedFounders = dbFounders.map(f => ({ ...f, _id: f._id.toString(), createdAt: f.createdAt?.toISOString(), updatedAt: f.updatedAt?.toISOString() }));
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
