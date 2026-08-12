import { Types } from "mongoose";
import type { IApplication } from "@/models/Application";
import {
  VERIFICATION_DOCUMENT_TYPES,
  type VerificationDocumentType,
} from "@/lib/verificationDocuments";
import {
  removeVerificationFile,
  storeVerificationFile,
  validateVerificationFile,
} from "@/lib/services/verificationDocumentStorage";
import { serializeVerificationDocuments } from "@/lib/services/architectVerificationDocs";

/**
 * Upload verification docs from FormData onto an Application (GridFS only).
 * Call after the Application document exists so applicationId can be stored in metadata.
 */
export async function applyApplicationVerificationUploadsFromFormData(
  application: IApplication,
  formData: FormData
): Promise<void> {
  const applicationId = String(application._id);
  const uploadedFileIds: string[] = [];

  try {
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

      const stored = await storeVerificationFile({
        buffer,
        filename: validated.filename,
        mimeType: validated.mimeType,
        applicationId,
        documentType,
      });
      uploadedFileIds.push(stored.fileId);

      if (!application.verificationDocuments) {
        application.verificationDocuments = {};
      }
      application.verificationDocuments[documentType] = {
        fileId: new Types.ObjectId(stored.fileId),
        filename: stored.filename,
        mimeType: stored.mimeType,
        size: stored.size,
        uploadedAt: new Date(stored.uploadedAt),
      };

      if (documentType === "aadhar") application.aadhar = "";
      if (documentType === "panCard") application.panCard = "";
      if (documentType === "academicDegree") application.academicDegree = "";
      if (documentType === "coaRegistration") application.coaRegistration = "";
    }

    application.markModified("verificationDocuments");
    await application.save();
  } catch (error) {
    for (const fileId of uploadedFileIds) {
      await removeVerificationFile(fileId);
    }
    throw error;
  }
}

export async function deleteApplicationVerificationFiles(
  docs: IApplication["verificationDocuments"] | undefined | null
): Promise<void> {
  if (!docs) return;
  for (const type of VERIFICATION_DOCUMENT_TYPES) {
    const doc = docs[type];
    if (doc?.fileId) {
      await removeVerificationFile(String(doc.fileId));
    }
  }
}

export function serializeApplicationVerificationDocuments(
  docs: IApplication["verificationDocuments"] | undefined | null
) {
  return serializeVerificationDocuments(docs as Parameters<typeof serializeVerificationDocuments>[0]);
}

export type { VerificationDocumentType };
