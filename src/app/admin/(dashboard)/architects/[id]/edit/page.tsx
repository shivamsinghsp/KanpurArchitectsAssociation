import { connectToDatabase } from "@/lib/db";
import Architect from "@/models/Architect";
import { notFound } from "next/navigation";
import EditArchitectForm from "./EditArchitectForm";

export default async function EditArchitectPage({ params }: { params: Promise<{ id: string }> }) {
  await connectToDatabase();
  
  const { id } = await params;

  let architect = null;
  try {
    architect = await Architect.findById(id).lean();
  } catch (error) {
    // If it's a CastError or similar, we just let architect be null
  }

  if (!architect) {
    notFound();
  }

  // Ensure _id is stringified for Client Component
  const architectData = { ...architect, _id: architect._id?.toString() || id };

  return <EditArchitectForm architect={architectData} />;
}
