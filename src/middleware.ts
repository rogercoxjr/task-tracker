import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './lib/jwt';

export function middleware(request: NextRequest) {
  // Get the pathname of the request
  const path = request.nextUrl.pathname;

  // Define protected paths
  const isProtectedPath =
    path.startsWith('/dashboard') ||
    path.startsWith('/parent') ||
    path.startsWith('/child') ||
    (path.startsWith('/api') && !path.startsWith('/api/auth'));

  // Check if the path is protected
  if (isProtectedPath) {
    const token = request.cookies.get('auth-token')?.value;

    if (!token) {
      // No token, redirect to login
      const url = new URL('/login', request.url);
      url.searchParams.set('callbackUrl', path);
      return NextResponse.redirect(url);
    }

    const payload = verifyToken(token);

    if (!payload) {
      // Invalid token, redirect to login
      const url = new URL('/login', request.url);
      url.searchParams.set('callbackUrl', path);
      return NextResponse.redirect(url);
    }

    // Check role-based access
    if (path.startsWith('/parent') && payload.role !== 'PARENT') {
      return NextResponse.redirect(new URL('/child/dashboard', request.url));
    }

    if (path.startsWith('/child') && payload.role !== 'CHILD') {
      return NextResponse.redirect(new URL('/parent/dashboard', request.url));
    }
  }

  // Allow the request to continue
  return NextResponse.next();
}

// Specify which routes should be checked by middleware
export const config = {
  matcher: [
    // Protect dashboard routes for both parents and children
    '/dashboard/:path*',
    '/parent/:path*',
    '/child/:path*',
    // Protect API routes except auth
    '/api/((?!auth).*)',
  ],
};