import { connectToDatabase } from "@/lib/db";
import Event from "@/models/Event";
import { notFound } from "next/navigation";
import EditEventForm from "./EditEventForm";

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  await connectToDatabase();
  
  const { id } = await params;

  let event;
  try {
    event = await Event.findById(id);
  } catch (error) {
    notFound();
  }

  if (!event) {
    notFound();
  }

  const eventData = JSON.parse(JSON.stringify(event));

  return <EditEventForm eventData={eventData} />;
}
