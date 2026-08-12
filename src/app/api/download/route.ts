import { NextResponse } from 'next/server';

/**
 * @deprecated Verification documents now stream from MongoDB GridFS via
 * /api/admin/architects/:id/documents/:fileId/download
 * or /api/admin/applications/:id/documents/:fileId/download
 */
export async function GET() {
  return new NextResponse(
    'Verification documents are no longer served from Cloudinary. Open Preview/Download from the admin member or application page.',
    { status: 410 }
  );
}
