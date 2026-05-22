import { connectToDatabase } from "@/lib/db";
import Event from "@/models/Event";
import { notFound } from "next/navigation";
import { EventDetailsView } from "@/components/events/EventDetailsView";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  
  if (id.length !== 24) return { title: "Event Not Found" };

  await connectToDatabase();
  const event = await Event.findById(id);
  
  if (!event) return { title: "Event Not Found" };

  return {
    title: `${event.title} | Kanpur Architects Association`,
    description: event.description?.substring(0, 150) || `Join us for the ${event.title}`,
  };
}

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (id.length !== 24) {
    notFound();
  }

  await connectToDatabase();
  const event = await Event.findById(id).lean();

  if (!event) {
    notFound();
  }

  const serializedEvent = JSON.parse(JSON.stringify(event));

  return <EventDetailsView event={serializedEvent} />;
}
