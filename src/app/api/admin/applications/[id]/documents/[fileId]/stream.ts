import { NextResponse } from "next/server";
import { Types } from "mongoose";
import { verifyAuth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import Application from "@/models/Application";
import {
  VERIFICATION_DOCUMENT_TYPES,
  type VerificationDocumentType,
  sanitizeDownloadFilename,
} from "@/lib/verificationDocuments";
import {
  getVerificationFileOrNull,
  streamVerificationFile,
} from "@/lib/services/verificationDocumentStorage";

async function requireAdmin() {
  try {
    await verifyAuth();
    return true;
  } catch {
    return false;
  }
}

function findOwnedDocument(
  application: {
    verificationDocuments?: Partial<
      Record<
        VerificationDocumentType,
        { fileId?: Types.ObjectId | string; filename?: string; mimeType?: string }
      >
    >;
  },
  fileId: string
) {
  for (const type of VERIFICATION_DOCUMENT_TYPES) {
    const doc = application.verificationDocuments?.[type];
    if (doc?.fileId && String(doc.fileId) === fileId) {
      return { type, doc };
    }
  }
  return null;
}

function streamResponse(
  stream: NodeJS.ReadableStream,
  options: {
    contentType: string;
    filename: string;
    disposition: "inline" | "attachment";
    length?: number;
  }
) {
  const headers = new Headers();
  headers.set("Content-Type", options.contentType || "application/octet-stream");
  headers.set(
    "Content-Disposition",
    `${options.disposition}; filename="${sanitizeDownloadFilename(options.filename)}"`
  );
  if (options.length) headers.set("Content-Length", String(options.length));
  headers.set("Cache-Control", "private, no-store");
  headers.set("X-Content-Type-Options", "nosniff");
  if (options.disposition === "inline") {
    headers.set("X-Frame-Options", "SAMEORIGIN");
    headers.set("Content-Security-Policy", "frame-ancestors 'self'");
  }

  const webStream = new ReadableStream({
    start(controller) {
      stream.on("data", (chunk: Buffer) => controller.enqueue(new Uint8Array(chunk)));
      stream.on("end", () => controller.close());
      stream.on("error", (err) => {
        console.error("[verification-docs] application stream error", err);
        try {
          controller.error(err);
        } catch {
          /* already closed */
        }
      });
    },
    cancel() {
      const nodeStream = stream as unknown as { destroy?: () => void };
      if (typeof nodeStream.destroy === "function") {
        nodeStream.destroy();
      }
    },
  });

  return new NextResponse(webStream, { status: 200, headers });
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string; fileId: string }> },
  mode: "preview" | "download"
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id: applicationId, fileId } = await context.params;
  console.info(`[verification-docs] application ${mode} requested`, { applicationId, fileId });

  if (!Types.ObjectId.isValid(applicationId) || !Types.ObjectId.isValid(fileId)) {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  await connectToDatabase();
  const application = await Application.findById(applicationId);
  if (!application) {
    return NextResponse.json({ success: false, error: "Document not available" }, { status: 404 });
  }

  const owned = findOwnedDocument(application, fileId);
  if (!owned) {
    return NextResponse.json({ success: false, error: "Document not available" }, { status: 404 });
  }

  const gridFile = await getVerificationFileOrNull(fileId);
  if (!gridFile) {
    return NextResponse.json({ success: false, error: "Document not available" }, { status: 404 });
  }

  const metaApplicationId =
    gridFile.metadata && (gridFile.metadata as { applicationId?: string }).applicationId;
  if (metaApplicationId && metaApplicationId !== applicationId) {
    return NextResponse.json({ success: false, error: "Document not available" }, { status: 403 });
  }

  const streamed = await streamVerificationFile(fileId);
  if (!streamed) {
    return NextResponse.json({ success: false, error: "Document not available" }, { status: 404 });
  }

  const filename = owned.doc.filename || streamed.file.filename || "document.pdf";
  const metaMime =
    streamed.file.metadata &&
    typeof (streamed.file.metadata as { mimeType?: string }).mimeType === "string"
      ? (streamed.file.metadata as { mimeType: string }).mimeType
      : undefined;
  const contentType = owned.doc.mimeType || metaMime || "application/octet-stream";

  return streamResponse(streamed.stream, {
    contentType,
    filename,
    disposition: mode === "download" ? "attachment" : "inline",
    length: streamed.file.length,
  });
}
