import { NextResponse } from "next/server";
import { verifyAuth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import Architect from "@/models/Architect";
import {
  isVerificationDocumentType,
  type VerificationDocumentType,
} from "@/lib/verificationDocuments";
import {
  removeVerificationFile,
  storeVerificationFile,
  validateVerificationFile,
} from "@/lib/services/verificationDocumentStorage";
import { Types } from "mongoose";

export const runtime = "nodejs";

async function requireAdmin() {
  try {
    await verifyAuth();
    return true;
  } catch {
    return false;
  }
}

function serializeDoc(doc: {
  fileId: Types.ObjectId | string;
  filename: string;
  mimeType: string;
  size: number;
  uploadedAt: Date | string;
  uploadedBy?: Types.ObjectId | string;
}) {
  return {
    fileId: String(doc.fileId),
    filename: doc.filename,
    mimeType: doc.mimeType,
    size: doc.size,
    uploadedAt:
      doc.uploadedAt instanceof Date
        ? doc.uploadedAt.toISOString()
        : String(doc.uploadedAt),
    uploadedBy: doc.uploadedBy ? String(doc.uploadedBy) : undefined,
  };
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id: architectId } = await context.params;
  if (!Types.ObjectId.isValid(architectId)) {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const architect = await Architect.findById(architectId);
    if (!architect) {
      return NextResponse.json({ success: false, error: "Architect not found" }, { status: 404 });
    }

    const formData = await request.formData();
    const typeRaw = String(formData.get("type") || "");
    const file = formData.get("file");

    if (!isVerificationDocumentType(typeRaw)) {
      return NextResponse.json({ success: false, error: "Invalid document type" }, { status: 400 });
    }
    if (!(file instanceof File) || file.size <= 0) {
      return NextResponse.json({ success: false, error: "Missing file" }, { status: 400 });
    }

    const documentType = typeRaw as VerificationDocumentType;
    const buffer = Buffer.from(await file.arrayBuffer());
    const validated = validateVerificationFile({
      name: file.name,
      type: file.type,
      size: file.size,
      buffer,
    });
    if (!validated.ok) {
      return NextResponse.json({ success: false, error: validated.error }, { status: validated.status });
    }

    const previous = architect.verificationDocuments?.[documentType];
    const previousFileId = previous?.fileId ? String(previous.fileId) : null;

    let stored;
    try {
      stored = await storeVerificationFile({
        buffer,
        filename: validated.filename,
        mimeType: validated.mimeType,
        architectId,
        documentType,
      });
    } catch (error) {
      console.error("[verification-docs] upload failed", { architectId, documentType, error });
      return NextResponse.json({ success: false, error: "Upload failed" }, { status: 500 });
    }

    if (!architect.verificationDocuments) {
      architect.verificationDocuments = {};
    }
    architect.verificationDocuments[documentType] = {
      fileId: new Types.ObjectId(stored.fileId),
      filename: stored.filename,
      mimeType: stored.mimeType,
      size: stored.size,
      uploadedAt: new Date(stored.uploadedAt),
    };

    // Clear legacy Cloudinary/string refs for this slot
    if (documentType === "aadhar") architect.aadhar = "";
    if (documentType === "panCard") architect.panCard = "";
    if (documentType === "coaRegistration") {
      // Keep coaNumber intact; only clear legacy doc URL/text if it was a URL
      if (architect.coaRegistration?.startsWith("http")) architect.coaRegistration = "";
    }
    if (documentType === "academicDegree") architect.academicDegree = "";

    try {
      architect.markModified("verificationDocuments");
      await architect.save();
      console.info("[verification-docs] Architect updated", { architectId, documentType, fileId: stored.fileId });
    } catch (error) {
      console.error("[verification-docs] Architect update failed after GridFS upload", {
        architectId,
        documentType,
        fileId: stored.fileId,
        error,
      });
      await removeVerificationFile(stored.fileId);
      return NextResponse.json({ success: false, error: "Upload failed" }, { status: 500 });
    }

    if (previousFileId && previousFileId !== stored.fileId) {
      const deleted = await removeVerificationFile(previousFileId);
      if (!deleted) {
        console.error("[verification-docs] orphan old file after replacement", {
          architectId,
          previousFileId,
        });
      }
    }

    return NextResponse.json({
      success: true,
      document: {
        type: documentType,
        ...serializeDoc(architect.verificationDocuments[documentType]!),
      },
    });
  } catch (error) {
    console.error("[verification-docs] unexpected upload error", error);
    return NextResponse.json({ success: false, error: "Upload failed" }, { status: 500 });
  }
}
