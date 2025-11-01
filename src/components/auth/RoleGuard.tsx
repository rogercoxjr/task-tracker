'use client';

import React, { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Spinner } from '@/components/ui/Spinner';

export interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles?: ('PARENT' | 'CHILD')[];
  requireAuth?: boolean;
  redirectTo?: string;
  fallback?: React.ReactNode;
}

/**
 * Client-side route protection component
 * Protects routes based on authentication and role requirements
 */
export const RoleGuard: React.FC<RoleGuardProps> = ({
  children,
  allowedRoles,
  requireAuth = true,
  redirectTo,
  fallback,
}) => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') return;

    // Check authentication requirement
    if (requireAuth && !session) {
      const loginUrl = redirectTo || '/login';
      router.push(loginUrl);
      return;
    }

    // Check role requirement
    if (allowedRoles && session?.user) {
      const userRole = session.user.role;
      if (!allowedRoles.includes(userRole)) {
        // Redirect to appropriate dashboard based on role
        const defaultRedirect =
          userRole === 'PARENT' ? '/parent' : '/child';
        router.push(redirectTo || defaultRedirect);
      }
    }
  }, [session, status, requireAuth, allowedRoles, router, redirectTo]);

  // Show loading state while checking session
  if (status === 'loading') {
    return (
      fallback || (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <Spinner size="lg" variant="primary" />
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      )
    );
  }

  // Not authenticated
  if (requireAuth && !session) {
    return fallback || null;
  }

  // Not authorized (wrong role)
  if (allowedRoles && session?.user) {
    const userRole = session.user.role;
    if (!allowedRoles.includes(userRole)) {
      return (
        fallback || (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <p className="text-red-600">
                You do not have permission to access this page
              </p>
            </div>
          </div>
        )
      );
    }
  }

  // Authorized - render children
  return <>{children}</>;
};

export default RoleGuard;
