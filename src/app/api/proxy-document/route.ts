import { NextResponse } from 'next/server';

/**
 * @deprecated Verification documents stream from GridFS admin APIs.
 * Kept only to avoid 404s from old bookmarks.
 */
export async function GET() {
  return new NextResponse(
    'Document proxy retired. Verification PDFs use MongoDB GridFS via authenticated admin APIs.',
    { status: 410 }
  );
}
