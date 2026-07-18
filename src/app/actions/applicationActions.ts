"use server";

import { connectToDatabase } from '@/lib/db';
import Application from '@/models/Application';
import { revalidatePath } from 'next/cache';
import { verifyAuth, hashPassword } from '@/lib/auth';
import { uploadImageToCloudinary } from '@/lib/cloudinary';
import Architect from '@/models/Architect';
import { sendArchitectWelcomeEmail } from '@/lib/email';

function getInitials(name: string) {
  return name
    .replace(/^Ar\.\s*/i, "")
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

export async function submitApplication(formData: FormData) {
  try {
    await connectToDatabase();
    
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;

    const firmName = formData.get("studio") as string || formData.get("organizationName") as string || formData.get("firmName") as string;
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
    const coaNumber = formData.get("coaNumber") as string;

    const pincode = formData.get("pincode") as string;
    const university = formData.get("university") as string;
    const graduationYear = formData.get("graduationYear") as string;
    const employmentType = formData.get("employmentType") as string;
    const organizationName = formData.get("organizationName") as string;
    const dateOfBirth = formData.get("dateOfBirth") as string;
    const maritalStatus = formData.get("maritalStatus") as string;
    const spouseBirthdate = formData.get("spouseBirthdate") as string;

    const marriageAnniversary = formData.get("marriageAnniversary") as string;
    const childrenNames = formData.getAll("childrenNames") as string[];
    const childrenBirthdates = formData.getAll("childrenBirthdates") as string[];
    const children = childrenNames
      .map((n, i) => ({ name: n.trim(), birthdate: childrenBirthdates[i]?.trim() || "" }))
      .filter(c => c.name !== "");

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

    // Handle Profile Image Upload
    const imageFile = formData.get("image") as File;
    let imageUrl = "";

    if (imageFile && imageFile.size > 0) {
      const arrayBuffer = await imageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      imageUrl = await uploadImageToCloudinary(buffer, "applications");
    }

    // Handle Latest Project Image Upload
    const latestProjectImageFile = formData.get("latestProjectImage") as File;
    let latestProjectImageUrl = "";

    if (latestProjectImageFile && latestProjectImageFile.size > 0) {
      const arrayBuffer = await latestProjectImageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      latestProjectImageUrl = await uploadImageToCloudinary(buffer, "projects");
    }

    const applicationData = {
      name,
      email,
      phone,
      coaRegistration: coaRegistrationUrl,
      coaNumber,
      firmName,
      officeLocation,
      residentialAddress,
      experience,
      projects,
      tags,
      latestProjectName,
      latestProjectImage: latestProjectImageUrl,
      image: imageUrl,
      pincode,
      university,
      graduationYear,
      employmentType,
      organizationName,
      dateOfBirth,
      maritalStatus,
      spouseBirthdate,
      children,
      aadhar: aadharUrl,
      panCard: panCardUrl,
      academicDegree: academicDegreeUrl,
      marriageAnniversary,
    };

    await Application.create(applicationData);
    revalidatePath('/admin');
    revalidatePath('/admin/applications');
    return { success: true };
  } catch (error: any) {
    console.error("Error submitting application:", error);
    return { success: false, error: error.message };
  }
}

export async function getApplications() {
  try {
    await verifyAuth();
    await connectToDatabase();
    const rawApps = await Application.find({}).lean().sort({ createdAt: -1 });
    const mapped = rawApps.map((doc: any) => ({
      ...doc,
      id: doc._id.toString()
    }));
    return JSON.parse(JSON.stringify(mapped));
  } catch (error) {
    console.error("Error fetching applications:", error);
    return [];
  }
}

export async function getPendingApplicationsCount() {
  try {
    await connectToDatabase();
    return await Application.countDocuments({ status: 'pending' });
  } catch (error) {
    console.error("Error fetching pending count:", error);
    return 0;
  }
}

export async function updateApplicationStatus(id: string, status: 'approved' | 'rejected') {
  try {
    await verifyAuth();
    await connectToDatabase();
    
    const app = await Application.findById(id);
    if (!app) {
      throw new Error("Application not found");
    }

    // If it's already approved, maybe we shouldn't create it again, but we just update status
    // To prevent duplicate architects if admin clicks multiple times (though UI might hide it)
    if (status === 'approved' && app.status !== 'approved') {
      // Generate a simple secure 8-character password
      const plainPassword = Math.random().toString(36).slice(-8);
      const hashedPassword = await hashPassword(plainPassword);

      const slug = app.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now();

      await Architect.create({
        name: app.name,
        slug,
        studio: app.firmName || 'Independent',
        email: app.email,
        password: hashedPassword,
        phone: app.phone,
        coaRegistration: app.coaRegistration,
        coaNumber: app.coaNumber,
        officeLocation: app.officeLocation,
        residentialAddress: app.residentialAddress,
        role: "Member",
        latestProjectName: app.latestProjectName,
        latestProjectImage: app.latestProjectImage,
        image: app.image,
        pincode: app.pincode,
        university: app.university,
        graduationYear: app.graduationYear,
        employmentType: app.employmentType,
        organizationName: app.organizationName,
        dateOfBirth: app.dateOfBirth,
        maritalStatus: app.maritalStatus,
        spouseBirthdate: app.spouseBirthdate,
        children: app.children || [],

        aadhar: app.aadhar,
        panCard: app.panCard,
        academicDegree: app.academicDegree,
        marriageAnniversary: app.marriageAnniversary,
        initials: getInitials(app.name),
        avatarColor: getRandomColor(),
        coverGradient: getRandomGradient(),
      });

      // Send the email if they provided an email address
      if (app.email) {
        await sendArchitectWelcomeEmail(app.email, app.name, plainPassword);
      }
    }

    app.status = status;
    await app.save();

    revalidatePath('/admin');
    revalidatePath('/admin/applications');
    revalidatePath('/');
    revalidatePath('/membership');
    revalidatePath('/members');
    return { success: true };
  } catch (error: any) {
    console.error("Error updating application status:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteApplication(id: string) {
  try {
    await verifyAuth();
    await connectToDatabase();
    await Application.findByIdAndDelete(id);
    revalidatePath('/admin');
    revalidatePath('/admin/applications');
    return { success: true };
  } catch (error: any) {
    console.error("Error deleting application:", error);
    return { success: false, error: error.message };
  }
}
