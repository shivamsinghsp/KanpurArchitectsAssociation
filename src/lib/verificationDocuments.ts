export const VERIFICATION_DOCUMENT_TYPES = [
  "aadhar",
  "panCard",
  "coaRegistration",
  "academicDegree",
] as const;

export type VerificationDocumentType = (typeof VERIFICATION_DOCUMENT_TYPES)[number];

export const VERIFICATION_DOC_LABELS: Record<VerificationDocumentType, string> = {
  aadhar: "Aadhar Document",
  panCard: "PAN Card Document",
  coaRegistration: "COA Registration Document",
  academicDegree: "Academic Degree Document",
};

/** Map form field name → canonical type (same for this project). */
export const VERIFICATION_FORM_FIELD_TO_TYPE: Record<string, VerificationDocumentType> = {
  aadhar: "aadhar",
  panCard: "panCard",
  coaRegistration: "coaRegistration",
  academicDegree: "academicDegree",
};

export const VERIFICATION_MAX_FILE_BYTES = 10 * 1024 * 1024;

export const VERIFICATION_ALLOWED_MIME_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
] as const;

export type VerificationDocumentMeta = {
  fileId: string;
  filename: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
  uploadedBy?: string;
};

export function isVerificationDocumentType(value: string): value is VerificationDocumentType {
  return (VERIFICATION_DOCUMENT_TYPES as readonly string[]).includes(value);
}

export function sanitizeDownloadFilename(name: string): string {
  const base = name.split(/[/\\]/).pop() || "document";
  return base.replace(/[^\w.\- ()[\]]+/g, "_").slice(0, 180) || "document";
}
