'use client';

import { useSession as useNextAuthSession } from 'next-auth/react';

/**
 * Custom hook wrapper for accessing user session
 * Provides type-safe access to session data
 */
export function useSession() {
  const { data: session, status, update } = useNextAuthSession();

  return {
    session,
    user: session?.user,
    status,
    isAuthenticated: status === 'authenticated',
    isLoading: status === 'loading',
    isUnauthenticated: status === 'unauthenticated',
    isParent: session?.user?.role === 'PARENT',
    isChild: session?.user?.role === 'CHILD',
    update,
  };
}

export default useSession;
