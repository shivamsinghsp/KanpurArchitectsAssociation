import { NextResponse } from 'next/server';

/**
 * @deprecated Use /document-preview?architectId=&fileId= (or applicationId)
 */
export async function GET(request: Request) {
  return NextResponse.redirect(new URL('/document-preview', request.url));
}
