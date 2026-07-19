import { connectToDatabase } from "@/lib/db";
import Event from "@/models/Event";
import { notFound } from "next/navigation";
import { EventDetailsView } from "@/components/events/EventDetailsView";
import { Metadata } from "next";

import { createPageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;

  if (id.length !== 24) {
    return createPageMetadata({ title: 'Event Not Found', path: `/events/${id}`, noIndex: true });
  }

  await connectToDatabase();
  const event = await Event.findById(id);

  if (!event) {
    return createPageMetadata({ title: 'Event Not Found', path: `/events/${id}`, noIndex: true });
  }

  return createPageMetadata({
    title: event.title,
    description: event.description?.substring(0, 160) || `Join us for ${event.title} in Kanpur.`,
    path: `/events/${id}`,
    image: event.coverImage,
    type: 'article',
  });
}

export const revalidate = 300;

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

  const serializedEvent = { ...event, _id: event._id.toString(), date: event.date?.toISOString(), createdAt: event.createdAt?.toISOString(), updatedAt: event.updatedAt?.toISOString() };

  return <EventDetailsView event={serializedEvent} />;
}
