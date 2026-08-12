import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const secretKey = process.env.JWT_SECRET || "default_secret_key";
const encodedKey = new TextEncoder().encode(secretKey);

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Protect all /admin routes except /admin/login
  if (path.startsWith('/admin') && !path.startsWith('/admin/login')) {
    const token = request.cookies.get('admin-token')?.value;

    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    try {
      // Verify token with Edge-compatible jose library
      await jwtVerify(token, encodedKey);
      return NextResponse.next();
    } catch {
      // Token invalid or expired
      const response = NextResponse.redirect(new URL('/admin/login', request.url));
      response.cookies.delete('admin-token');
      return response;
    }
  }

  // Redirect authenticated admins away from the login page
  if (path === '/admin/login') {
    const token = request.cookies.get('admin-token')?.value;
    if (token) {
      try {
        await jwtVerify(token, encodedKey);
        return NextResponse.redirect(new URL('/admin', request.url));
      } catch {
        // Just let them log in if token is invalid
      }
    }
  }

  // Protect member dashboard
  if (path === '/dashboard' || path.startsWith('/dashboard/')) {
    const token = request.cookies.get('architect-token')?.value;

    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    try {
      await jwtVerify(token, encodedKey);
      return NextResponse.next();
    } catch {
      const response = NextResponse.redirect(new URL('/login', request.url));
      response.cookies.delete('architect-token');
      return response;
    }
  }

  // Send already-authenticated members past the login page
  if (path === '/login') {
    const token = request.cookies.get('architect-token')?.value;
    if (token) {
      try {
        await jwtVerify(token, encodedKey);
        return NextResponse.redirect(new URL('/dashboard', request.url));
      } catch {
        // Invalid token — allow login form
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*', '/login'],
};
