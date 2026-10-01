"use server";

import { connectToDatabase } from '@/lib/db';
import Application from '@/models/Application';
import { revalidatePath } from 'next/cache';
import { verifyAuth, hashPassword } from '@/lib/auth';
import { uploadImageToCloudinary } from '@/lib/cloudinary';
import Architect from '@/models/Architect';
import { sendArchitectWelcomeEmail } from '@/lib/email';
import { requireCoaNumber } from '@/lib/coa';
import {
  applyApplicationVerificationUploadsFromFormData,
  deleteApplicationVerificationFiles,
  serializeApplicationVerificationDocuments,
} from '@/lib/services/applicationVerificationDocs';
import { validateGoogleMapsUrl } from '@/lib/googleMaps';
import { VERIFICATION_DOCUMENT_TYPES } from '@/lib/verificationDocuments';
import { Types } from 'mongoose';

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
    const googleMapsUrl = validateGoogleMapsUrl(formData.get("googleMapsUrl") as string | null);
    const residentialAddress = formData.get("residentialAddress") as string;
    const latestProjectName = formData.get("latestProjectName") as string;
    const coaNumber = requireCoaNumber(formData.get("coaNumber"));
    const role = formData.get("role") as string;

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

    const coaRegistrationFile = formData.get("coaRegistration");
    if (!(coaRegistrationFile instanceof File) || coaRegistrationFile.size <= 0) {
      return { success: false, error: "COA Registration document is required." };
    }

    // Profile + project images stay on Cloudinary
    const imageFile = formData.get("image") as File;
    let imageUrl = "";

    if (imageFile && imageFile.size > 0) {
      const arrayBuffer = await imageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      imageUrl = await uploadImageToCloudinary(buffer, "applications");
    }

    const latestProjectImageFile = formData.get("latestProjectImage") as File;
    let latestProjectImageUrl = "";

    if (latestProjectImageFile && latestProjectImageFile.size > 0) {
      const arrayBuffer = await latestProjectImageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      latestProjectImageUrl = await uploadImageToCloudinary(buffer, "projects");
    }

    const application = await Application.create({
      name,
      email,
      phone,
      coaRegistration: "",
      coaNumber,
      firmName,
      officeLocation,
      googleMapsUrl,
      residentialAddress,
      role,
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
      aadhar: "",
      panCard: "",
      academicDegree: "",
      marriageAnniversary,
    });

    try {
      await applyApplicationVerificationUploadsFromFormData(application, formData);
    } catch (err) {
      console.error("[verification-docs] application upload failed", err);
      await deleteApplicationVerificationFiles(application.verificationDocuments);
      await Application.findByIdAndDelete(application._id);
      const message = err instanceof Error ? err.message : "Failed to upload verification documents.";
      return { success: false, error: message };
    }

    if (!application.verificationDocuments?.coaRegistration?.fileId) {
      await deleteApplicationVerificationFiles(application.verificationDocuments);
      await Application.findByIdAndDelete(application._id);
      return { success: false, error: "COA Registration document is required." };
    }

    revalidatePath('/admin');
    revalidatePath('/admin/applications');
    return { success: true };
  } catch (error: unknown) {
    console.error("Error submitting application:", error);
    return { success: false, error: error instanceof Error ? error.message : "Submission failed" };
  }
}

export async function getApplications() {
  try {
    await verifyAuth();
    await connectToDatabase();
    const rawApps = await Application.find({}).lean().sort({ createdAt: -1 });
    const mapped = rawApps.map((doc) => {
      const id = String(doc._id);
      return {
        ...doc,
        id,
        _id: id,
        verificationDocuments: serializeApplicationVerificationDocuments(doc.verificationDocuments),
      };
    });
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

    if (status === 'approved' && app.status !== 'approved') {
      const plainPassword = Math.random().toString(36).slice(-8);
      const hashedPassword = await hashPassword(plainPassword);

      const slug = app.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now();

      const verificationDocuments: Record<string, {
        fileId: Types.ObjectId;
        filename: string;
        mimeType: string;
        size: number;
        uploadedAt: Date;
      }> = {};

      for (const type of VERIFICATION_DOCUMENT_TYPES) {
        const doc = app.verificationDocuments?.[type];
        if (doc?.fileId) {
          verificationDocuments[type] = {
            fileId: doc.fileId,
            filename: doc.filename,
            mimeType: doc.mimeType,
            size: doc.size,
            uploadedAt: doc.uploadedAt,
          };
        }
      }

      await Architect.create({
        name: app.name,
        slug,
        studio: app.firmName || 'Independent',
        email: app.email,
        password: hashedPassword,
        phone: app.phone,
        coaRegistration: "",
        coaNumber: app.coaNumber,
        officeLocation: app.officeLocation,
        googleMapsUrl: app.googleMapsUrl || "",
        residentialAddress: app.residentialAddress,
        role: app.role || "Member",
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
        aadhar: "",
        panCard: "",
        academicDegree: "",
        verificationDocuments,
        marriageAnniversary: app.marriageAnniversary,
        initials: getInitials(app.name),
        avatarColor: getRandomColor(),
        coverGradient: getRandomGradient(),
      });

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
    revalidatePath('/our-executives');
    return { success: true };
  } catch (error: unknown) {
    console.error("Error updating application status:", error);
    return { success: false, error: error instanceof Error ? error.message : "Update failed" };
  }
}

export async function deleteApplication(id: string) {
  try {
    await verifyAuth();
    await connectToDatabase();
    const app = await Application.findById(id);
    if (app) {
      await deleteApplicationVerificationFiles(app.verificationDocuments);
      await app.deleteOne();
    }
    revalidatePath('/admin');
    revalidatePath('/admin/applications');
    return { success: true };
  } catch (error: unknown) {
    console.error("Error deleting application:", error);
    return { success: false, error: error instanceof Error ? error.message : "Delete failed" };
  }
}
