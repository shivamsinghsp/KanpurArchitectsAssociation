import { ObjectId } from "mongodb";
import {
  deleteFromVerificationGridFS,
  findVerificationGridFSFile,
  openVerificationGridFSDownloadStream,
  uploadToVerificationGridFS,
} from "@/lib/gridfs";
import {
  VERIFICATION_ALLOWED_MIME_TYPES,
  VERIFICATION_MAX_FILE_BYTES,
  type VerificationDocumentMeta,
  type VerificationDocumentType,
  sanitizeDownloadFilename,
} from "@/lib/verificationDocuments";

function detectMimeFromMagic(buffer: Buffer, fallback: string): string {
  if (buffer.length >= 4 && buffer[0] === 0x25 && buffer[1] === 0x50 && buffer[2] === 0x44 && buffer[3] === 0x46) {
    return "application/pdf";
  }
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return "image/png";
  }
  if (
    buffer.length >= 12 &&
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return "image/webp";
  }
  return fallback;
}

export function validateVerificationFile(file: {
  name?: string;
  type?: string;
  size?: number;
  buffer: Buffer;
}): { ok: true; mimeType: string; filename: string } | { ok: false; error: string; status: number } {
  if (!file.buffer?.length || !file.size) {
    return { ok: false, error: "Missing file", status: 400 };
  }
  if ((file.size || file.buffer.length) > VERIFICATION_MAX_FILE_BYTES) {
    return { ok: false, error: "File too large (max 10MB)", status: 413 };
  }

  const declared = (file.type || "").toLowerCase();
  const mimeType = detectMimeFromMagic(file.buffer, declared || "application/octet-stream");
  const allowed = (VERIFICATION_ALLOWED_MIME_TYPES as readonly string[]).includes(mimeType)
    || (VERIFICATION_ALLOWED_MIME_TYPES as readonly string[]).includes(declared);

  if (!allowed) {
    return { ok: false, error: "Unsupported file type. Use PDF, JPG, or PNG.", status: 415 };
  }

  const filename = sanitizeDownloadFilename(file.name || `document.${mimeType === "application/pdf" ? "pdf" : "bin"}`);
  return { ok: true, mimeType: mimeType.startsWith("image/") || mimeType === "application/pdf" ? mimeType : declared, filename };
}

export async function storeVerificationFile(options: {
  buffer: Buffer;
  filename: string;
  mimeType: string;
  documentType: VerificationDocumentType;
  architectId?: string;
  applicationId?: string;
  uploadedBy?: string;
}): Promise<VerificationDocumentMeta> {
  console.info("[verification-docs] upload started", {
    architectId: options.architectId || null,
    applicationId: options.applicationId || null,
    documentType: options.documentType,
    size: options.buffer.length,
  });

  const uploaded = await uploadToVerificationGridFS({
    buffer: options.buffer,
    filename: options.filename,
    contentType: options.mimeType,
    metadata: {
      architectId: options.architectId || null,
      applicationId: options.applicationId || null,
      documentType: options.documentType,
      uploadedBy: options.uploadedBy || null,
      originalName: options.filename,
      mimeType: options.mimeType,
    },
  });

  console.info("[verification-docs] GridFS file created", {
    architectId: options.architectId || null,
    applicationId: options.applicationId || null,
    documentType: options.documentType,
    fileId: String(uploaded.fileId),
  });

  return {
    fileId: String(uploaded.fileId),
    filename: uploaded.filename,
    mimeType: options.mimeType,
    size: uploaded.length,
    uploadedAt: new Date().toISOString(),
    uploadedBy: options.uploadedBy,
  };
}

export async function removeVerificationFile(fileId: string): Promise<boolean> {
  console.info("[verification-docs] delete requested", { fileId });
  const ok = await deleteFromVerificationGridFS(fileId);
  if (ok) console.info("[verification-docs] PDF deleted", { fileId });
  return ok;
}

export async function getVerificationFileOrNull(fileId: string) {
  return findVerificationGridFSFile(fileId);
}

export async function streamVerificationFile(fileId: string) {
  const file = await findVerificationGridFSFile(fileId);
  if (!file) return null;
  const stream = await openVerificationGridFSDownloadStream(fileId);
  return { file, stream };
}

export function isObjectIdString(value: string): boolean {
  return ObjectId.isValid(value);
}
