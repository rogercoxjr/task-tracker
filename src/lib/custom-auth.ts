import { cookies } from 'next/headers';
import { verifyToken, JWTPayload } from './jwt';

export interface Session {
  user: JWTPayload;
}

/**
 * Get the current session from cookies (server-side)
 */
export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;

  if (!token) {
    return null;
  }

  const payload = verifyToken(token);

  if (!payload) {
    return null;
  }

  return {
    user: payload,
  };
}

/**
 * Get the current user from the session
 */
export async function getCurrentUser(): Promise<JWTPayload | null> {
  const session = await getSession();
  return session?.user || null;
}

/**
 * Check if the current user is a parent
 */
export async function isParentUser(): Promise<boolean> {
  const user = await getCurrentUser();
  return user?.role === 'PARENT';
}

/**
 * Check if the current user is a child
 */
export async function isChildUser(): Promise<boolean> {
  const user = await getCurrentUser();
  return user?.role === 'CHILD';
}

/**
 * Require authentication - throws if not authenticated
 */
export async function requireAuth(): Promise<JWTPayload> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
}

/**
 * Require parent role - throws if not a parent
 */
export async function requireParent(): Promise<JWTPayload> {
  const user = await requireAuth();
  if (user.role !== 'PARENT') {
    throw new Error('Forbidden: Parent role required');
  }
  return user;
}