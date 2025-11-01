import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const token = req.auth;
  const path = req.nextUrl.pathname;

  // Allow public routes without authentication
  if (path === '/' || path.startsWith('/login') || path.startsWith('/components-demo') || path.startsWith('/test-dashboard')) {
    return NextResponse.next();
  }

  // Require authentication for all other routes
  if (!token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // Role-based access control
  const role = token.user?.role;

  // Parent-only routes
  if (path.startsWith('/parent')) {
    if (role !== 'PARENT') {
      return NextResponse.redirect(new URL('/child', req.url));
    }
  }

  // Child-only routes
  if (path.startsWith('/child')) {
    if (role !== 'CHILD') {
      return NextResponse.redirect(new URL('/parent', req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
};
