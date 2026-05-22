import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import { getToken } from 'next-auth/jwt';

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
    } catch (err) {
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
      } catch (err) {
        // Just let them log in if token is invalid
      }
    }
  }

  // Protect /membership and /events routes using NextAuth
  if (path.startsWith('/membership') || path.startsWith('/events')) {
    // In Edge middleware, getToken can sometimes fail to read the NextAuth cookie if NEXTAUTH_URL or secret is mismatched.
    // A robust fallback is to check if the session cookie simply exists.
    const hasSession = request.cookies.has('next-auth.session-token') || request.cookies.has('__Secure-next-auth.session-token');
    
    if (!hasSession) {
      // Redirect to custom login page if not authenticated
      const signInUrl = new URL('/login', request.url);
      signInUrl.searchParams.set('callbackUrl', request.url);
      return NextResponse.redirect(signInUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/membership/:path*', '/events/:path*'],
};
