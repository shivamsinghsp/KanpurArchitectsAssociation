"use server";

import { connectToDatabase } from "@/lib/db";
import Architect from "@/models/Architect";
import { uploadImageToCloudinary, deleteImageFromCloudinary } from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { verifyAuth, verifyArchitectAuth, hashPassword } from "@/lib/auth";
import { sendArchitectWelcomeEmail } from "@/lib/email";
import { requireCoaNumber } from "@/lib/coa";
import { applyVerificationUploadsFromFormData } from "@/lib/services/architectVerificationDocs";
import { removeVerificationFile } from "@/lib/services/verificationDocumentStorage";
import { VERIFICATION_DOCUMENT_TYPES } from "@/lib/verificationDocuments";
import { validateGoogleMapsUrl } from "@/lib/googleMaps";
import { isValidDesignation, DEFAULT_DESIGNATION, isExecutiveRole } from "@/lib/designations";

function getInitials(name: string) {
  return name
    .replace(/^Ar\.\s*/i, "") // Remove 'Ar.' prefix if present
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();
}

function getRandomColor() {
  const colors = [
    "bg-[#867C7D]", "bg-[#A89292]", "bg-[#C4A484]",
    "bg-[#B78B5A]", "bg-[#5A6B5D]", "bg-[#4A5D6A]"
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

function getRandomGradient() {
  const gradients = [
    "from-[#F5F0EB] to-[#FFFFFF]",
    "from-[#EDE8E3] to-[#F5F0EB]",
    "from-[#F5F0EB] to-[#F9F6F3]"
  ];
  return gradients[Math.floor(Math.random() * gradients.length)];
}

export async function createArchitect(formData: FormData) {
  await verifyAuth();
  await connectToDatabase();

  const name = formData.get("name") as string;
  const studio = formData.get("studio") as string || formData.get("organizationName") as string || "Independent Architect";
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;

  const officeLocation = formData.get("officeLocation") as string;
  const googleMapsUrl = validateGoogleMapsUrl(formData.get("googleMapsUrl") as string | null);
  const residentialAddress = formData.get("residentialAddress") as string;
  const experience = parseInt(formData.get("experience") as string) || 0;
  const projects = parseInt(formData.get("projects") as string) || 0;
  const tagsRaw = formData.getAll("tags") as string[];
  const tags = tagsRaw
    .flatMap(t => t.split(","))
    .map(t => t.trim())
    .filter(t => t !== "");
  const latestProjectName = formData.get("latestProjectName") as string;
  const roleRaw = formData.get("role") as string || DEFAULT_DESIGNATION;
  const role = isValidDesignation(roleRaw) ? roleRaw : DEFAULT_DESIGNATION;

  const pincode = formData.get("pincode") as string;
  const employmentType = formData.get("employmentType") as string;
  const organizationName = formData.get("organizationName") as string;
  const university = formData.get("university") as string;
  const graduationYear = formData.get("graduationYear") as string;
  const dateOfBirth = formData.get("dateOfBirth") as string;
  const maritalStatus = formData.get("maritalStatus") as string;
  const spouseBirthdate = formData.get("spouseBirthdate") as string;
  const marriageAnniversary = formData.get("marriageAnniversary") as string;
  const childrenBirthdates = formData.getAll("childrenBirthdates") as string[];
  const children = childrenBirthdates
    .map((b, i) => ({ name: `Child ${i + 1}`, birthdate: b.trim() }))
    .filter(c => c.birthdate !== "");

  const coaNumber = requireCoaNumber(formData.get("coaNumber"));



  // Profile + project images stay on Cloudinary
  const imageFile = formData.get("image") as File;
  let imageUrl = "";

  if (imageFile && imageFile.size > 0) {
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    imageUrl = await uploadImageToCloudinary(buffer, "architects");
  }

  const latestProjectImageFile = formData.get("latestProjectImage") as File;
  let latestProjectImageUrl = "";

  if (latestProjectImageFile && latestProjectImageFile.size > 0) {
    const arrayBuffer = await latestProjectImageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    latestProjectImageUrl = await uploadImageToCloudinary(buffer, "projects");
  }

  // Generate a simple secure 8-character password
  const plainPassword = Math.random().toString(36).slice(-8);
  const hashedPassword = await hashPassword(plainPassword);

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now();

  const architect = await Architect.create({
    name,
    slug,
    studio,
    email,
    password: hashedPassword,
    phone,
    coaNumber,
    officeLocation,
    googleMapsUrl,
    residentialAddress,
    experience,
    projects,
    tags,
    role,
    latestProjectName,
    latestProjectImage: latestProjectImageUrl,
    image: imageUrl,
    initials: getInitials(name),
    avatarColor: getRandomColor(),
    coverGradient: getRandomGradient(),
    pincode,
    employmentType,
    organizationName,
    university,
    graduationYear,
    dateOfBirth,
    maritalStatus,
    spouseBirthdate,
    marriageAnniversary,
    children,
  });

  // Verification PDFs/images → MongoDB GridFS (never Cloudinary)
  try {
    await applyVerificationUploadsFromFormData(architect, formData);
  } catch (err) {
    console.error("Verification document upload failed:", err);
    throw new Error(
      err instanceof Error ? err.message : "Failed to upload verification document. Please try again."
    );
  }

  // Send the email if they provided an email address
  if (email) {
    await sendArchitectWelcomeEmail(email, name, plainPassword);
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/membership");
  revalidatePath("/members");
  revalidatePath("/our-executives");
  redirect("/admin/architects");
}

export async function updateArchitect(id: string, formData: FormData) {
  await verifyAuth();
  await connectToDatabase();

  const name = formData.get("name") as string;
  const studio = formData.get("studio") as string || formData.get("organizationName") as string || "Independent Architect";
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;

  const officeLocation = formData.get("officeLocation") as string;
  const googleMapsUrl = validateGoogleMapsUrl(formData.get("googleMapsUrl") as string | null);
  const residentialAddress = formData.get("residentialAddress") as string;
  const experience = parseInt(formData.get("experience") as string) || 0;
  const projects = parseInt(formData.get("projects") as string) || 0;
  const tagsRaw = formData.getAll("tags") as string[];
  const tags = tagsRaw
    .flatMap(t => t.split(","))
    .map(t => t.trim())
    .filter(t => t !== "");

  const pincode = formData.get("pincode") as string;
  const employmentType = formData.get("employmentType") as string;
  const organizationName = formData.get("organizationName") as string;
  const university = formData.get("university") as string;
  const graduationYear = formData.get("graduationYear") as string;
  const dateOfBirth = formData.get("dateOfBirth") as string;
  const maritalStatus = formData.get("maritalStatus") as string;
  const spouseBirthdate = formData.get("spouseBirthdate") as string;
  const marriageAnniversary = formData.get("marriageAnniversary") as string;
  const childrenBirthdates = formData.getAll("childrenBirthdates") as string[];
  const children = childrenBirthdates
    .map((b, i) => ({ name: `Child ${i + 1}`, birthdate: b.trim() }))
    .filter(c => c.birthdate !== "");

  const coaNumber = requireCoaNumber(formData.get("coaNumber"));



  const latestProjectName = formData.get("latestProjectName") as string;

  const imageFile = formData.get("image") as File;
  // Only admins (verifyAuth passed above) can set executive designations.
  const roleRaw = formData.get("role") as string;
  const role = roleRaw && isValidDesignation(roleRaw) ? roleRaw : undefined;

  const updateData: Record<string, unknown> = {
    name, studio, email, phone,
    officeLocation, googleMapsUrl, residentialAddress, latestProjectName, coaNumber,
    pincode, employmentType, organizationName, university, graduationYear,
    dateOfBirth, maritalStatus, spouseBirthdate, marriageAnniversary, children,
    ...(role !== undefined && { role }),
  };

  if (imageFile && imageFile.size > 0) {
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    updateData.image = await uploadImageToCloudinary(buffer, "architects");
  }

  const latestProjectImageFile = formData.get("latestProjectImage") as File;
  if (latestProjectImageFile && latestProjectImageFile.size > 0) {
    const arrayBuffer = await latestProjectImageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    updateData.latestProjectImage = await uploadImageToCloudinary(buffer, "projects");
  }

  await Architect.findByIdAndUpdate(id, updateData);

  const architect = await Architect.findById(id);
  if (architect) {
    try {
      await applyVerificationUploadsFromFormData(architect, formData);
    } catch (err) {
      console.error("Verification document upload failed:", err);
      throw new Error(
        err instanceof Error ? err.message : "Failed to upload verification document. Please try again."
      );
    }
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/membership");
  revalidatePath("/members");
  revalidatePath(`/members/${id}`);
  revalidatePath("/our-executives");
  revalidatePath(`/our-executives/${id}`);
  revalidatePath(`/architects/${id}`);
  redirect("/admin/architects");
}

export async function deleteArchitect(id: string) {
  await verifyAuth();
  await connectToDatabase();
  const arch = await Architect.findById(id);
  if (arch) {
    if (arch.image) {
      await deleteImageFromCloudinary(arch.image);
    }
    if (arch.latestProjectImage) {
      await deleteImageFromCloudinary(arch.latestProjectImage);
    }
    for (const type of VERIFICATION_DOCUMENT_TYPES) {
      const doc = arch.verificationDocuments?.[type];
      if (doc?.fileId) {
        await removeVerificationFile(String(doc.fileId));
      }
    }
  }
  await Architect.findByIdAndDelete(id);
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/membership");
  revalidatePath("/members");
  revalidatePath("/our-executives");
}

export async function updateArchitectProfile(formData: FormData) {
  const payload = await verifyArchitectAuth();
  await connectToDatabase();

  const id = payload.id;
  const name = formData.get("name") as string;
  const studio = formData.get("studio") as string || formData.get("organizationName") as string || "Independent Architect";
  const phone = formData.get("phone") as string;

  const officeLocation = formData.get("officeLocation") as string;
  const googleMapsUrl = validateGoogleMapsUrl(formData.get("googleMapsUrl") as string | null);
  const residentialAddress = formData.get("residentialAddress") as string;
  const experience = parseInt(formData.get("experience") as string) || 0;
  const projects = parseInt(formData.get("projects") as string) || 0;
  const tagsRaw = formData.getAll("tags") as string[];
  const tags = tagsRaw
    .flatMap(t => t.split(","))
    .map(t => t.trim())
    .filter(t => t !== "");

  const pincode = formData.get("pincode") as string;
  const employmentType = formData.get("employmentType") as string;
  const organizationName = formData.get("organizationName") as string;
  const university = formData.get("university") as string;
  const graduationYear = formData.get("graduationYear") as string;
  const dateOfBirth = formData.get("dateOfBirth") as string;
  const maritalStatus = formData.get("maritalStatus") as string;
  const spouseBirthdate = formData.get("spouseBirthdate") as string;
  const marriageAnniversary = formData.get("marriageAnniversary") as string;
  const childrenBirthdates = formData.getAll("childrenBirthdates") as string[];
  const children = childrenBirthdates
    .map((b, i) => ({ name: `Child ${i + 1}`, birthdate: b.trim() }))
    .filter(c => c.birthdate !== "");

  const coaNumber = requireCoaNumber(formData.get("coaNumber"));

  const latestProjectName = formData.get("latestProjectName") as string;

  let updateData: Record<string, unknown> = {
    name, studio, phone,
    officeLocation, googleMapsUrl, residentialAddress, latestProjectName, coaNumber,
    pincode, employmentType, organizationName, university, graduationYear,
    dateOfBirth, maritalStatus, spouseBirthdate, marriageAnniversary, children
  };

  // Profile + project images stay on Cloudinary
  const imageFile = formData.get("image") as File;
  if (imageFile && imageFile.size > 0) {
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    updateData.image = await uploadImageToCloudinary(buffer, "architects");
  }

  const latestProjectImageFile = formData.get("latestProjectImage") as File;
  if (latestProjectImageFile && latestProjectImageFile.size > 0) {
    const arrayBuffer = await latestProjectImageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    updateData.latestProjectImage = await uploadImageToCloudinary(buffer, "projects");
  }

  await Architect.findByIdAndUpdate(id, updateData);

  // Members may also upload verification docs → GridFS
  const architect = await Architect.findById(id);
  if (architect) {
    await applyVerificationUploadsFromFormData(architect, formData);
  }

  revalidatePath("/");
  revalidatePath("/members");
  revalidatePath("/our-executives");
  revalidatePath(`/members/${id}`);
  revalidatePath(`/our-executives/${id}`);
  revalidatePath(`/architects/${id}`);
  revalidatePath("/membership");

  return { success: true };
}
