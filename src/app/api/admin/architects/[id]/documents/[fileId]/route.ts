import { NextResponse } from "next/server";
import { Types } from "mongoose";
import { verifyAuth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import Architect from "@/models/Architect";
import {
  VERIFICATION_DOCUMENT_TYPES,
  type VerificationDocumentType,
} from "@/lib/verificationDocuments";
import { removeVerificationFile } from "@/lib/services/verificationDocumentStorage";

export const runtime = "nodejs";

async function requireAdmin() {
  try {
    await verifyAuth();
    return true;
  } catch {
    return false;
  }
}

function findOwnedDocument(
  architect: {
    verificationDocuments?: Partial<
      Record<VerificationDocumentType, { fileId?: Types.ObjectId | string }>
    >;
  },
  fileId: string
) {
  for (const type of VERIFICATION_DOCUMENT_TYPES) {
    const doc = architect.verificationDocuments?.[type];
    if (doc?.fileId && String(doc.fileId) === fileId) {
      return { type, doc };
    }
  }
  return null;
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string; fileId: string }> }
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id: architectId, fileId } = await context.params;
  if (!Types.ObjectId.isValid(architectId) || !Types.ObjectId.isValid(fileId)) {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  await connectToDatabase();
  const architect = await Architect.findById(architectId);
  if (!architect) {
    return NextResponse.json({ success: false, error: "Document not available" }, { status: 404 });
  }

  const owned = findOwnedDocument(architect, fileId);
  if (!owned) {
    return NextResponse.json({ success: false, error: "Document not available" }, { status: 404 });
  }

  const deleted = await removeVerificationFile(fileId);
  if (!deleted) {
    return NextResponse.json({ success: false, error: "Delete failed" }, { status: 500 });
  }

  const type = owned.type;
  if (architect.verificationDocuments) {
    architect.set(`verificationDocuments.${type}`, undefined);
    architect.markModified("verificationDocuments");
  }
  if (type === "aadhar") architect.aadhar = "";
  if (type === "panCard") architect.panCard = "";
  if (type === "academicDegree") architect.academicDegree = "";
  if (type === "coaRegistration" && architect.coaRegistration?.startsWith("http")) {
    architect.coaRegistration = "";
  }

  try {
    await architect.save();
  } catch (error) {
    console.error("[verification-docs] Architect update failed after GridFS delete", {
      architectId,
      fileId,
      error,
    });
    return NextResponse.json(
      { success: false, error: "Document removed from storage but profile update failed" },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}
