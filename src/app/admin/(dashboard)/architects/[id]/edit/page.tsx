import { connectToDatabase } from "@/lib/db";
import Architect from "@/models/Architect";
import { notFound } from "next/navigation";
import EditArchitectForm from "./EditArchitectForm";
import { resolveCoaNumber } from "@/lib/coa";
import { serializeVerificationDocuments } from "@/lib/services/architectVerificationDocs";

function serializeArchitect(architect: Record<string, unknown>, fallbackId: string) {
  const childrenRaw = Array.isArray(architect.children) ? architect.children : [];
  const children = childrenRaw.map((child) => {
    if (typeof child === "string") return child;
    if (child && typeof child === "object") {
      const c = child as { name?: string; birthdate?: string };
      return {
        name: c.name || "",
        birthdate: c.birthdate || "",
      };
    }
    return { name: "", birthdate: "" };
  });

  const coaRegistrationRaw = (architect.coaRegistration as string) || "";
  const coaNumber =
    resolveCoaNumber({
      coaNumber: (architect.coaNumber as string) || "",
      coaRegistration: coaRegistrationRaw,
    }) || "";

  const asImageUrl = (value: unknown) => {
    const s = typeof value === "string" ? value.trim() : "";
    return /^https?:\/\//i.test(s) ? s : "";
  };

  const verificationDocuments = serializeVerificationDocuments(
    architect.verificationDocuments as Parameters<typeof serializeVerificationDocuments>[0]
  );

  return {
    _id: String(architect._id ?? fallbackId),
    name: (architect.name as string) || "",
    email: (architect.email as string) || "",
    phone: (architect.phone as string) || "",
    dateOfBirth: (architect.dateOfBirth as string) || "",
    coaNumber,
    marriageAnniversary: (architect.marriageAnniversary as string) || "",
    spouseBirthdate: (architect.spouseBirthdate as string) || "",
    children,
    officeLocation: (architect.officeLocation as string) || "",
    googleMapsUrl: (architect.googleMapsUrl as string) || "",
    residentialAddress: (architect.residentialAddress as string) || "",
    pincode: (architect.pincode as string) || "",
    employmentType: (architect.employmentType as string) || "",
    organizationName: (architect.organizationName as string) || "",
    studio: (architect.studio as string) || "",
    university: (architect.university as string) || "",
    graduationYear: (architect.graduationYear as string) || "",
    verificationDocuments,
    latestProjectName: (architect.latestProjectName as string) || "",
    image: asImageUrl(architect.image) || null,
    latestProjectImage: asImageUrl(architect.latestProjectImage) || null,
    maritalStatus: (architect.maritalStatus as string) || "Single",
    tags: Array.isArray(architect.tags) ? (architect.tags as string[]) : [],
    role: (architect.role as string) || "Member",
  };
}

export default async function EditArchitectPage({ params }: { params: Promise<{ id: string }> }) {
  await connectToDatabase();

  const { id } = await params;

  let architect = null;
  try {
    architect = await Architect.findById(id).lean();
  } catch {
    // invalid id
  }

  if (!architect) {
    notFound();
  }

  const architectData = serializeArchitect(architect as unknown as Record<string, unknown>, id);

  return <EditArchitectForm architect={architectData} />;
}
