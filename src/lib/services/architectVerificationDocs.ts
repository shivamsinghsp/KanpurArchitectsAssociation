import { Types } from "mongoose";
import type { IArchitect } from "@/models/Architect";
import {
  VERIFICATION_DOCUMENT_TYPES,
  type VerificationDocumentType,
} from "@/lib/verificationDocuments";
import {
  removeVerificationFile,
  storeVerificationFile,
  validateVerificationFile,
} from "@/lib/services/verificationDocumentStorage";

/**
 * Upload verification docs from a multipart FormData onto an Architect.
 * Uses GridFS only — never Cloudinary.
 */
export async function applyVerificationUploadsFromFormData(
  architect: IArchitect,
  formData: FormData
): Promise<void> {
  const architectId = String(architect._id);

  for (const documentType of VERIFICATION_DOCUMENT_TYPES) {
    const file = formData.get(documentType);
    if (!(file instanceof File) || file.size <= 0) continue;

    const buffer = Buffer.from(await file.arrayBuffer());
    const validated = validateVerificationFile({
      name: file.name,
      type: file.type,
      size: file.size,
      buffer,
    });
    if (!validated.ok) {
      throw new Error(validated.error);
    }

    const previous = architect.verificationDocuments?.[documentType];
    const previousFileId = previous?.fileId ? String(previous.fileId) : null;

    const stored = await storeVerificationFile({
      buffer,
      filename: validated.filename,
      mimeType: validated.mimeType,
      architectId,
      documentType,
    });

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

    if (documentType === "aadhar") architect.aadhar = "";
    if (documentType === "panCard") architect.panCard = "";
    if (documentType === "academicDegree") architect.academicDegree = "";
    if (documentType === "coaRegistration" && architect.coaRegistration?.startsWith("http")) {
      architect.coaRegistration = "";
    }

    architect.markModified("verificationDocuments");

    try {
      await architect.save();
    } catch (error) {
      await removeVerificationFile(stored.fileId);
      throw error;
    }

    if (previousFileId && previousFileId !== stored.fileId) {
      await removeVerificationFile(previousFileId);
    }
  }
}

export function serializeVerificationDocuments(
  docs: IArchitect["verificationDocuments"] | undefined | null
): Partial<Record<VerificationDocumentType, {
  fileId: string;
  filename: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
}>> {
  const out: Partial<Record<VerificationDocumentType, {
    fileId: string;
    filename: string;
    mimeType: string;
    size: number;
    uploadedAt: string;
  }>> = {};

  if (!docs) return out;

  for (const type of VERIFICATION_DOCUMENT_TYPES) {
    const doc = docs[type];
    if (!doc?.fileId) continue;
    out[type] = {
      fileId: String(doc.fileId),
      filename: doc.filename,
      mimeType: doc.mimeType,
      size: doc.size,
      uploadedAt: doc.uploadedAt instanceof Date ? doc.uploadedAt.toISOString() : String(doc.uploadedAt),
    };
  }
  return out;
}
