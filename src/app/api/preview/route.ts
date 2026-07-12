import { NextResponse } from 'next/server';

/**
 * Redirects the old /api/preview route to the new client-side /document-preview page.
 * This handles stale links in the browser or bookmarks.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const fileUrl = searchParams.get('url');

  if (!fileUrl) {
    return new NextResponse('Missing url parameter', { status: 400 });
  }

  // Redirect to the new client-side preview page
  return NextResponse.redirect(new URL(`/document-preview?url=${encodeURIComponent(fileUrl)}`, request.url));
}
