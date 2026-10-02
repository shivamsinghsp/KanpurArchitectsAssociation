import { HeroSection } from "@/components/home/HeroSection";
import dynamic from 'next/dynamic';
import { connectToDatabase } from "@/lib/db";
import Event from "@/models/Event";
import { getActiveAdsForPage } from "@/app/actions/adActions";
import { getFoundingTeam } from "@/app/actions/founderActions";
import { getLeadershipProfiles } from "@/app/actions/leadershipActions";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { createPageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { LeadershipProfileView } from "@/app/actions/leadershipActions";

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
const OurExecutivesCTA = dynamic(() =>
  import("@/components/home/OurExecutivesCTA").then((mod) => mod.OurExecutivesCTA)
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
  let serializedEvents: Record<string, unknown>[] = [];
  let serializedFounders: Array<{
    id: string;
    name: string;
    designation?: string;
    image?: string;
    slot?: number;
  }> = [];
  let leadershipProfiles: LeadershipProfileView[] = [];
  let ads: Awaited<ReturnType<typeof getActiveAdsForPage>> = [];

  try {
    await connectToDatabase();

    const [dbEvents, founders, leaders, homepageAds] = await Promise.all([
      Event.find().sort({ date: 1 }).select("-__v").lean(),
      getFoundingTeam(),
      getLeadershipProfiles(),
      getActiveAdsForPage("homepage"),
    ]);

    serializedEvents = dbEvents.map((e) => ({
      ...e,
      _id: e._id.toString(),
      date: e.date?.toISOString(),
      createdAt: e.createdAt?.toISOString(),
      updatedAt: e.updatedAt?.toISOString(),
    }));
    serializedFounders = founders;
    leadershipProfiles = leaders;
    ads = homepageAds;
  } catch (error) {
    console.error("Failed to fetch homepage data:", error);
    try {
      ads = await getActiveAdsForPage("homepage");
    } catch {
      ads = [];
    }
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
      <LeadershipShowcase leaders={leadershipProfiles} />
      <AdBanner ads={ads} />
      <WelcomeSection />
      <OurExecutivesCTA />
      <VisionaryArchitects />
      <CTASection />
      <EventsCalendar events={serializedEvents} standalone />
    </>
  );
}
