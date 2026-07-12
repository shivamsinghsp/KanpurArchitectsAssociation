import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const fileUrl = searchParams.get('url');

  if (!fileUrl) {
    return new NextResponse('Missing url parameter', { status: 400 });
  }

  // Only allow Cloudinary URLs for security
  if (!fileUrl.includes('res.cloudinary.com')) {
    return new NextResponse('Invalid URL — only Cloudinary documents allowed', { status: 403 });
  }

  try {
    let fetchUrl = fileUrl;
    let response = await fetch(fetchUrl);
    
    // Fallback: If original URL fails, try alternating between /image/upload/ and /raw/upload/
    // because legacy documents might have been uploaded with the wrong resource_type
    if (!response.ok) {
      if (fileUrl.includes('/image/upload/')) {
        fetchUrl = fileUrl.replace('/image/upload/', '/raw/upload/');
        response = await fetch(fetchUrl);
      } else if (fileUrl.includes('/raw/upload/')) {
        fetchUrl = fileUrl.replace('/raw/upload/', '/image/upload/');
        response = await fetch(fetchUrl);
      }
    }

    if (!response.ok) {
      return new NextResponse('Document not found in Cloudinary. The file may have been deleted or corrupted.', { status: 404 });
    }

    const arrayBuffer = await response.arrayBuffer();
    
    // Check if Cloudinary returned an HTML error page (can happen with invalid PDFs)
    const firstBytes = new Uint8Array(arrayBuffer.slice(0, 20));
    const firstChars = new TextDecoder().decode(firstBytes);
    if (firstChars.trimStart().startsWith('<') && !firstChars.includes('%PDF')) {
      return new NextResponse('Cloudinary returned an invalid document format. The file may need to be re-uploaded.', { status: 422 });
    }

    return serveDocument(arrayBuffer, fetchUrl, response);
  } catch (error) {
    console.error("Document proxy error:", error);
    return new NextResponse('Failed to load document securely from Cloudinary', { status: 500 });
  }
}

function serveDocument(arrayBuffer: ArrayBuffer, url: string, originalResponse: Response): NextResponse {
  const headers = new Headers();

  // Determine Content-Type
  let contentType = originalResponse.headers.get('Content-Type') || 'application/octet-stream';
  
  const urlLower = url.toLowerCase();
  if (urlLower.endsWith('.pdf')) {
    contentType = 'application/pdf';
  } else if (urlLower.endsWith('.jpg') || urlLower.endsWith('.jpeg')) {
    contentType = 'image/jpeg';
  } else if (urlLower.endsWith('.png')) {
    contentType = 'image/png';
  }
  
  // Magic bytes fallback for exact MIME detection
  const bytes = new Uint8Array(arrayBuffer.slice(0, 5));
  if (bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) {
    contentType = 'application/pdf';
  } else if (bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) {
    contentType = 'image/jpeg';
  } else if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) {
    contentType = 'image/png';
  }

  headers.set('Content-Type', contentType);
  // "inline" forces the browser to display it instead of downloading
  headers.set('Content-Disposition', 'inline');
  headers.set('Content-Length', arrayBuffer.byteLength.toString());
  headers.set('Cache-Control', 'public, max-age=3600');
  
  // Crucial: Allow embedding in our own iframes
  headers.set('X-Frame-Options', 'SAMEORIGIN');

  return new NextResponse(arrayBuffer, { status: 200, headers });
}
