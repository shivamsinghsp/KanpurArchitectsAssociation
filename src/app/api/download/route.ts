import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const fileUrl = searchParams.get('url');

  if (!fileUrl) {
    return new NextResponse('Missing url parameter', { status: 400 });
  }

  try {
    const response = await fetch(fileUrl);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.statusText}`);
    }

    const blob = await response.blob();
    const headers = new Headers();
    headers.set('Content-Type', response.headers.get('Content-Type') || 'application/octet-stream');
    
    // Extract filename or default to document
    let filename = 'document';
    const parts = fileUrl.split('/');
    const lastPart = parts[parts.length - 1];
    if (lastPart) {
      filename = lastPart.split('?')[0]; // remove query strings
    }
    
    headers.set('Content-Disposition', `attachment; filename="${filename}"`);

    return new NextResponse(blob, { status: 200, statusText: "OK", headers });
  } catch (error) {
    console.error("Proxy download error:", error);
    return new NextResponse('Failed to download file securely', { status: 500 });
  }
}
