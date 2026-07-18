"use server";

import { connectToDatabase } from "@/lib/db";
import Architect from "@/models/Architect";
import { uploadImageToCloudinary, deleteImageFromCloudinary } from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { verifyAuth, verifyArchitectAuth, hashPassword } from "@/lib/auth";
import { sendArchitectWelcomeEmail } from "@/lib/email";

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
  const residentialAddress = formData.get("residentialAddress") as string;
  const experience = parseInt(formData.get("experience") as string) || 0;
  const projects = parseInt(formData.get("projects") as string) || 0;
  const tagsRaw = formData.getAll("tags") as string[];
  const tags = tagsRaw
    .flatMap(t => t.split(","))
    .map(t => t.trim())
    .filter(t => t !== "");
  const latestProjectName = formData.get("latestProjectName") as string;
  const role = formData.get("role") as string || "Member";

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

  const coaNumber = formData.get("coaNumber") as string;



  // Handle Profile Image Upload
  const imageFile = formData.get("image") as File;
  let imageUrl = "";

  if (imageFile && imageFile.size > 0) {
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    imageUrl = await uploadImageToCloudinary(buffer, "architects");
  }

  // Handle Latest Project Image Upload
  const latestProjectImageFile = formData.get("latestProjectImage") as File;
  let latestProjectImageUrl = "";

  if (latestProjectImageFile && latestProjectImageFile.size > 0) {
    const arrayBuffer = await latestProjectImageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    latestProjectImageUrl = await uploadImageToCloudinary(buffer, "projects");
  }

  // Handle Identity Documents Upload
  const aadharFile = formData.get("aadhar") as File;
  let aadharUrl = "";
  if (aadharFile && aadharFile.size > 0) {
    const arrayBuffer = await aadharFile.arrayBuffer();
    aadharUrl = await uploadImageToCloudinary(Buffer.from(arrayBuffer), "documents", aadharFile.name);
  }

  const panCardFile = formData.get("panCard") as File;
  let panCardUrl = "";
  if (panCardFile && panCardFile.size > 0) {
    const arrayBuffer = await panCardFile.arrayBuffer();
    panCardUrl = await uploadImageToCloudinary(Buffer.from(arrayBuffer), "documents", panCardFile.name);
  }

  const coaRegistrationFile = formData.get("coaRegistration") as File;
  let coaRegistrationUrl = "";
  if (coaRegistrationFile && coaRegistrationFile.size > 0) {
    const arrayBuffer = await coaRegistrationFile.arrayBuffer();
    coaRegistrationUrl = await uploadImageToCloudinary(Buffer.from(arrayBuffer), "documents", coaRegistrationFile.name);
  }

  const academicDegreeFile = formData.get("academicDegree") as File;
  let academicDegreeUrl = "";
  if (academicDegreeFile && academicDegreeFile.size > 0) {
    const arrayBuffer = await academicDegreeFile.arrayBuffer();
    academicDegreeUrl = await uploadImageToCloudinary(Buffer.from(arrayBuffer), "documents", academicDegreeFile.name);
  }

  // Generate a simple secure 8-character password
  const plainPassword = Math.random().toString(36).slice(-8);
  const hashedPassword = await hashPassword(plainPassword);

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now();

  await Architect.create({
    name,
    slug,
    studio,
    email,
    password: hashedPassword,
    phone,
    coaRegistration: coaRegistrationUrl,
    coaNumber,
    aadhar: aadharUrl,
    panCard: panCardUrl,
    academicDegree: academicDegreeUrl,
    officeLocation,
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

  // Send the email if they provided an email address
  if (email) {
    await sendArchitectWelcomeEmail(email, name, plainPassword);
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/membership");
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

  const coaNumber = formData.get("coaNumber") as string;



  const latestProjectName = formData.get("latestProjectName") as string;

  // Handle Profile Image Upload
  const imageFile = formData.get("image") as File;
  let updateData: any = {
    name, studio, email, phone,
    officeLocation, residentialAddress, latestProjectName, coaNumber,
    pincode, employmentType, organizationName, university, graduationYear,
    dateOfBirth, maritalStatus, spouseBirthdate, marriageAnniversary, children
  };

  // Handle Identity Documents Upload
  const aadharFile = formData.get("aadhar") as File;
  if (aadharFile && aadharFile.size > 0) {
    const arrayBuffer = await aadharFile.arrayBuffer();
    updateData.aadhar = await uploadImageToCloudinary(Buffer.from(arrayBuffer), "documents", aadharFile.name);
  }

  const panCardFile = formData.get("panCard") as File;
  if (panCardFile && panCardFile.size > 0) {
    const arrayBuffer = await panCardFile.arrayBuffer();
    updateData.panCard = await uploadImageToCloudinary(Buffer.from(arrayBuffer), "documents", panCardFile.name);
  }

  const coaRegistrationFile = formData.get("coaRegistration") as File;
  if (coaRegistrationFile && coaRegistrationFile.size > 0) {
    const arrayBuffer = await coaRegistrationFile.arrayBuffer();
    updateData.coaRegistration = await uploadImageToCloudinary(Buffer.from(arrayBuffer), "documents", coaRegistrationFile.name);
  }

  const academicDegreeFile = formData.get("academicDegree") as File;
  if (academicDegreeFile && academicDegreeFile.size > 0) {
    const arrayBuffer = await academicDegreeFile.arrayBuffer();
    updateData.academicDegree = await uploadImageToCloudinary(Buffer.from(arrayBuffer), "documents", academicDegreeFile.name);
  }

  if (imageFile && imageFile.size > 0) {
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    updateData.image = await uploadImageToCloudinary(buffer, "architects");
  }

  // Handle Latest Project Image Upload
  const latestProjectImageFile = formData.get("latestProjectImage") as File;
  if (latestProjectImageFile && latestProjectImageFile.size > 0) {
    const arrayBuffer = await latestProjectImageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    updateData.latestProjectImage = await uploadImageToCloudinary(buffer, "projects");
  }

  await Architect.findByIdAndUpdate(id, updateData);

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/membership");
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
  }
  await Architect.findByIdAndDelete(id);
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/membership");
}

export async function updateArchitectProfile(formData: FormData) {
  const payload = await verifyArchitectAuth();
  await connectToDatabase();

  const id = payload.id;
  const name = formData.get("name") as string;
  const studio = formData.get("studio") as string || formData.get("organizationName") as string || "Independent Architect";
  const phone = formData.get("phone") as string;

  const officeLocation = formData.get("officeLocation") as string;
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

  const coaNumber = formData.get("coaNumber") as string;

  const latestProjectName = formData.get("latestProjectName") as string;

  let updateData: any = {
    name, studio, phone,
    officeLocation, residentialAddress, latestProjectName, coaNumber,
    pincode, employmentType, organizationName, university, graduationYear,
    dateOfBirth, maritalStatus, spouseBirthdate, marriageAnniversary, children
  };

  // Handle Secure Identity Documents Uploads
  const coaRegistrationFile = formData.get("coaRegistration") as File;
  if (coaRegistrationFile && coaRegistrationFile.size > 0) {
    const arrayBuffer = await coaRegistrationFile.arrayBuffer();
    updateData.coaRegistration = await uploadImageToCloudinary(Buffer.from(arrayBuffer), "documents", coaRegistrationFile.name);
  }

  const aadharFile = formData.get("aadhar") as File;
  if (aadharFile && aadharFile.size > 0) {
    const arrayBuffer = await aadharFile.arrayBuffer();
    updateData.aadhar = await uploadImageToCloudinary(Buffer.from(arrayBuffer), "documents", aadharFile.name);
  }

  const panCardFile = formData.get("panCard") as File;
  if (panCardFile && panCardFile.size > 0) {
    const arrayBuffer = await panCardFile.arrayBuffer();
    updateData.panCard = await uploadImageToCloudinary(Buffer.from(arrayBuffer), "documents", panCardFile.name);
  }

  const academicDegreeFile = formData.get("academicDegree") as File;
  if (academicDegreeFile && academicDegreeFile.size > 0) {
    const arrayBuffer = await academicDegreeFile.arrayBuffer();
    updateData.academicDegree = await uploadImageToCloudinary(Buffer.from(arrayBuffer), "documents", academicDegreeFile.name);
  }

  // Handle Profile Image Upload
  const imageFile = formData.get("image") as File;
  if (imageFile && imageFile.size > 0) {
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    updateData.image = await uploadImageToCloudinary(buffer, "architects");
  }

  // Handle Latest Project Image Upload
  const latestProjectImageFile = formData.get("latestProjectImage") as File;
  if (latestProjectImageFile && latestProjectImageFile.size > 0) {
    const arrayBuffer = await latestProjectImageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    updateData.latestProjectImage = await uploadImageToCloudinary(buffer, "projects");
  }

  await Architect.findByIdAndUpdate(id, updateData);

  revalidatePath("/");
  revalidatePath("/membership");
  revalidatePath(`/architects/${id}`);

  return { success: true };
}
