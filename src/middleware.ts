import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Allow access to public routes
    if (path === '/' || path.startsWith('/login')) {
      return NextResponse.next();
    }

    // Require authentication for protected routes
    if (!token) {
      return NextResponse.redirect(new URL('/login', req.url));
    }

    // Role-based access control
    const role = token.role;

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
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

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
