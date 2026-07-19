import { HeroSection } from "@/components/home/HeroSection";
import dynamic from 'next/dynamic';
import { connectToDatabase } from "@/lib/db";
import Event from "@/models/Event";
import Founder from "@/models/Founder";
import { getActiveAdsForPage } from "@/app/actions/adActions";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { createPageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

const FounderShowcase = dynamic(() =>
  import("@/components/home/FounderShowcase").then((mod) => mod.FounderShowcase)
);
const LeadershipShowcase = dynamic(() =>
  import("@/components/home/LeadershipShowcase").then((mod) => mod.LeadershipShowcase)
);
const AdBanner = dynamic(() =>
  import("@/components/home/AdBanner").then((mod) => mod.AdBanner)
);
const WelcomeSection = dynamic(() =>
  import("@/components/home/WelcomeSection").then((mod) => mod.WelcomeSection)
);
const VisionaryArchitects = dynamic(() =>
  import("@/components/home/VisionaryArchitects").then((mod) => mod.VisionaryArchitects)
);
const CTASection = dynamic(() =>
  import("@/components/home/CTASection").then((mod) => mod.CTASection)
);
const EventsCalendar = dynamic(() =>
  import("@/components/events/EventsGrid").then((mod) => mod.EventsCalendar)
);

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: '/',
});

export const revalidate = 300;

export default async function Home() {
  const ads = await getActiveAdsForPage('homepage');

  let serializedEvents: Record<string, unknown>[] = [];
  let serializedFounders: Array<{
    _id: string;
    name: string;
    designation?: string;
    image?: string;
  }> = [];
  try {
    await connectToDatabase();

    const dbEvents = await Event.find().sort({ date: 1 }).lean();
    serializedEvents = dbEvents.map((e) => ({
      ...e,
      _id: e._id.toString(),
      date: e.date?.toISOString(),
      createdAt: e.createdAt?.toISOString(),
      updatedAt: e.updatedAt?.toISOString(),
    }));

    const dbFounders = await Founder.find({ isActive: true }).sort({ order: 1 }).lean();
    serializedFounders = dbFounders.map((f) => ({
      _id: f._id.toString(),
      name: f.name ?? '',
      designation: f.designation,
      image: f.image,
      createdAt: f.createdAt?.toISOString(),
      updatedAt: f.updatedAt?.toISOString(),
    }));
  } catch (error) {
    console.error("Failed to fetch data for homepage:", error);
  }

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: absoluteUrl(''),
    logo: absoluteUrl('/Logo.png'),
    description: siteConfig.description,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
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
