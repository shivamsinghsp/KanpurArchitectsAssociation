"use server";

import { connectToDatabase } from "@/lib/db";
import LeadershipProfile, {
  type LeadershipRoleKey,
} from "@/models/LeadershipProfile";
import { uploadImageToCloudinary, deleteImageFromCloudinary } from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";
import { verifyAuth } from "@/lib/auth";

export type LeadershipProfileView = {
  id: string;
  roleKey: LeadershipRoleKey;
  name: string;
  designation: string;
  image: string;
  shortQuote: string;
  bodyParagraphs: string[];
  signatureName: string;
  signatureLines: string[];
  signatureTitle: string;
  href: string;
};

const ROLE_META: Record<
  LeadershipRoleKey,
  { href: string; defaultDesignation: string }
> = {
  president: { href: "/president", defaultDesignation: "President" },
  "general-secretary": {
    href: "/general-secretary",
    defaultDesignation: "General Secretary",
  },
};

const DEFAULTS: Record<LeadershipRoleKey, Omit<LeadershipProfileView, "id" | "href">> = {
  president: {
    roleKey: "president",
    name: "Ar. Anil Kumar Verma",
    designation: "President",
    image: "/Anil Kumar Verma.jpg.jpeg",
    shortQuote:
      "Architecture and Town Planning has always been practiced by human beings in all parts of the world since ancient times. Monuments like Taj Mahal",
    bodyParagraphs: [
      "Architecture and Town Planning has always been practiced by human beings in all parts of the world since ancient times. Monuments like Taj Mahal, Leaning Tower of Pisa, Pyramids of Egypt, Colosseum of Rome, Great Wall of China etc and cultures like Sindhu Ghati, Mohan Jodaro & Hadaapa, City of Babylon, etc are the biggest examples of Architectural legacy, high-grade town planning skills and great knowledge of mankind of all ages.",
      "We as professionals of this field have the privilege and responsibility of shaping the built environment of our city. It is essential that we prioritize cleanliness, environmental sustainability, and modernisation to upgrade the living conditions. We all as professionals of the same field, have the privilege and responsibility of shaping the architecture of our city, using modern designs and techniques and at the same time preserving the heritage and its flora fauna.",
      "By incorporating designs that prioritize clean and sustainable environment, we can help to create a healthier and more liveable city for all. From energy-efficient buildings to green public spaces and intelligent transportation systems, the potential for innovative and sustainable design in Kanpur is limitless.",
      "Furthermore, by embracing modernisation and technological innovation, we can help to position Kanpur as a leader in the field of architecture. From the incorporation of smart technologies to the use of cutting-edge materials and techniques, there are endless opportunities for us to push the boundaries of what is possible and create designs that are truly transformative.",
      "I encourage you all to embrace these principles in your work and use your skills and expertise to create a built environment that is not only functional and beautiful, but also sustainable and responsive to the needs of our city. Together, we can make Kanpur a model for modern, liveable cities in India and beyond.",
    ],
    signatureName: "Anil Kumar Verma",
    signatureLines: [
      "B.Arch (IIT Roorkee)",
      "P.G. Diploma in Town Planning (Univ. of Szczecin, Poland)",
    ],
    signatureTitle: "President, KAA",
  },
  "general-secretary": {
    roleKey: "general-secretary",
    name: "Ar. Dhirendra K. Mishra",
    designation: "General Secretary",
    image: "/Dhirendra Kumar Mishra.jpeg",
    shortQuote:
      "Architects play a vital role in shaping up the society through their endeavour in practising architecture, interior and landscape. They are in endless quest",
    bodyParagraphs: [
      "Architects play a vital role in shaping up the society through their endeavour in practising architecture, interior and landscape. They are in endless quest of creating habitats which could serve for the better living of people on one hand and on the other they keep trying to upgrade the standards of built environment with means available to them.",
      "This gives me immense pleasure while presenting the website of KANPUR ARCHITECT ASSOCIATION in the capacity of general secretary of KAA. This web site is intended to act as tool for communicating the various events and programmes which I have visioned for updation of architect members of KAA.",
      "This also bridges the gap between common man and the fraternity of architects of Kanpur and exposes the common man to the latest in government policies and bye laws for development of all kind of built mass.",
      "I hope this website will proved to be a milestone in the history of Kanpur Architect Association.",
    ],
    signatureName: "Ar. Dhirendra K. Mishra",
    signatureLines: [],
    signatureTitle: "General Secretary, KAA",
  },
};

function isRoleKey(value: string): value is LeadershipRoleKey {
  return value === "president" || value === "general-secretary";
}

function serialize(
  doc: {
    _id: { toString(): string };
    roleKey: LeadershipRoleKey;
    name: string;
    designation: string;
    image: string;
    shortQuote: string;
    bodyParagraphs?: string[];
    signatureName?: string;
    signatureLines?: string[];
    signatureTitle?: string;
  }
): LeadershipProfileView {
  return {
    id: doc._id.toString(),
    roleKey: doc.roleKey,
    name: doc.name,
    designation: doc.designation,
    image: doc.image,
    shortQuote: doc.shortQuote,
    bodyParagraphs: doc.bodyParagraphs?.length
      ? doc.bodyParagraphs
      : DEFAULTS[doc.roleKey].bodyParagraphs,
    signatureName: doc.signatureName || DEFAULTS[doc.roleKey].signatureName,
    signatureLines: doc.signatureLines?.length
      ? doc.signatureLines
      : DEFAULTS[doc.roleKey].signatureLines,
    signatureTitle: doc.signatureTitle || DEFAULTS[doc.roleKey].signatureTitle,
    href: ROLE_META[doc.roleKey].href,
  };
}

let leadershipDefaultsEnsured = false;

async function ensureDefaults() {
  if (leadershipDefaultsEnsured) return;

  const count = await LeadershipProfile.countDocuments({
    roleKey: { $in: ["president", "general-secretary"] },
  });
  if (count >= 2) {
    leadershipDefaultsEnsured = true;
    return;
  }

  for (const roleKey of Object.keys(DEFAULTS) as LeadershipRoleKey[]) {
    const existing = await LeadershipProfile.findOne({ roleKey }).lean();
    if (existing) continue;
    const d = DEFAULTS[roleKey];
    await LeadershipProfile.create({
      roleKey,
      name: d.name,
      designation: d.designation,
      image: d.image,
      shortQuote: d.shortQuote,
      bodyParagraphs: d.bodyParagraphs,
      signatureName: d.signatureName,
      signatureLines: d.signatureLines,
      signatureTitle: d.signatureTitle,
    });
  }
  leadershipDefaultsEnsured = true;
}

export async function getLeadershipProfiles(): Promise<LeadershipProfileView[]> {
  try {
    await connectToDatabase();
    await ensureDefaults();
    const docs = await LeadershipProfile.find({
      roleKey: { $in: ["president", "general-secretary"] },
    }).lean();

    const byRole = new Map(docs.map((d) => [d.roleKey, d]));
    return (["president", "general-secretary"] as LeadershipRoleKey[]).map((roleKey) => {
      const doc = byRole.get(roleKey);
      if (doc) return serialize(doc as Parameters<typeof serialize>[0]);
      const d = DEFAULTS[roleKey];
      return { ...d, id: roleKey, href: ROLE_META[roleKey].href };
    });
  } catch (error) {
    console.error("Error fetching leadership profiles:", error);
    return (["president", "general-secretary"] as LeadershipRoleKey[]).map((roleKey) => ({
      ...DEFAULTS[roleKey],
      id: roleKey,
      href: ROLE_META[roleKey].href,
    }));
  }
}

export async function getLeadershipByRole(
  roleKey: LeadershipRoleKey
): Promise<LeadershipProfileView> {
  try {
    await connectToDatabase();
    await ensureDefaults();
    const doc = await LeadershipProfile.findOne({ roleKey }).lean();
    if (doc) return serialize(doc as Parameters<typeof serialize>[0]);
  } catch (error) {
    console.error("Error fetching leadership profile:", error);
  }

  return {
    ...DEFAULTS[roleKey],
    id: roleKey,
    href: ROLE_META[roleKey].href,
  };
}

function parseParagraphs(raw: string): string[] {
  return raw
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function parseLines(raw: string): string[] {
  return raw
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

export async function updateLeadershipProfile(formData: FormData) {
  try {
    await verifyAuth();
    await connectToDatabase();
    await ensureDefaults();

    const roleKeyRaw = String(formData.get("roleKey") || "");
    if (!isRoleKey(roleKeyRaw)) {
      return { success: false, error: "Invalid leadership role." };
    }
    const roleKey = roleKeyRaw;

    const name = String(formData.get("name") || "").trim();
    const designation = String(formData.get("designation") || "").trim();
    const shortQuote = String(formData.get("shortQuote") || "").trim();
    const bodyRaw = String(formData.get("body") || "").trim();
    const signatureName = String(formData.get("signatureName") || "").trim();
    const signatureTitle = String(formData.get("signatureTitle") || "").trim();
    const signatureLinesRaw = String(formData.get("signatureLines") || "");

    if (!name || !designation || !shortQuote || !bodyRaw) {
      return { success: false, error: "Name, designation, short quote, and full message are required." };
    }

    const existing = await LeadershipProfile.findOne({ roleKey });
    if (!existing) {
      return { success: false, error: "Leadership profile not found." };
    }

    let imageUrl = existing.image;
    const croppedImage = formData.get("croppedImage");
    const imageFile = formData.get("image");

    if (typeof croppedImage === "string" && croppedImage.startsWith("data:image")) {
      const base64Data = croppedImage.replace(/^data:image\/\w+;base64,/, "");
      const buffer = Buffer.from(base64Data, "base64");
      const uploaded = await uploadImageToCloudinary(buffer, "leadership");
      if (existing.image.startsWith("http")) {
        await deleteImageFromCloudinary(existing.image);
      }
      imageUrl = uploaded;
    } else if (imageFile instanceof File && imageFile.size > 0) {
      const buffer = Buffer.from(await imageFile.arrayBuffer());
      const uploaded = await uploadImageToCloudinary(buffer, "leadership", imageFile.name);
      if (existing.image.startsWith("http")) {
        await deleteImageFromCloudinary(existing.image);
      }
      imageUrl = uploaded;
    }

    existing.name = name;
    existing.designation = designation;
    existing.shortQuote = shortQuote;
    existing.bodyParagraphs = parseParagraphs(bodyRaw);
    existing.signatureName = signatureName || name;
    existing.signatureLines = parseLines(signatureLinesRaw);
    existing.signatureTitle = signatureTitle || ROLE_META[roleKey].defaultDesignation;
    existing.image = imageUrl;
    await existing.save();

    revalidatePath("/");
    revalidatePath("/president");
    revalidatePath("/general-secretary");
    revalidatePath("/admin/cms");

    return { success: true };
  } catch (error: unknown) {
    console.error("Error updating leadership profile:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to update profile.",
    };
  }
}
