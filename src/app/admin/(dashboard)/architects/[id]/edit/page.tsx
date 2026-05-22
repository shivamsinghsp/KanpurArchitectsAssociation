import { connectToDatabase } from "@/lib/db";
import Architect from "@/models/Architect";
import { notFound } from "next/navigation";
import EditArchitectForm from "./EditArchitectForm";

export default async function EditArchitectPage({ params }: { params: Promise<{ id: string }> }) {
  await connectToDatabase();
  
  const { id } = await params;

  let architect;
  try {
    architect = await Architect.findById(id);
  } catch (error) {
    notFound();
  }

  if (!architect) {
    notFound();
  }

  // Convert mongoose document to plain JS object to pass safely to Client Component
  const architectData = JSON.parse(JSON.stringify(architect));

  return <EditArchitectForm architect={architectData} />;
}
