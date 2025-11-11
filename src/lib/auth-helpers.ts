import { getServerSession } from 'next-auth';
import { authOptions } from './auth';

/**
 * Get the current session from the server
 * Use this in Server Components and API routes
 */
export async function getSession() {
  return await getServerSession(authOptions);
}

/**
 * Get the current user from the session
 * Returns null if not authenticated
 */
export async function getCurrentUser() {
  const session = await getSession();
  return session?.user || null;
}

/**
 * Check if the current user is a parent
 */
export async function isParentUser() {
  const user = await getCurrentUser();
  return user?.role === 'PARENT';
}

/**
 * Check if the current user is a child
 */
export async function isChildUser() {
  const user = await getCurrentUser();
  return user?.role === 'CHILD';
}

/**
 * Require authentication - throws if not authenticated
 */
export async function requireAuth() {
  const session = await getSession();
  if (!session?.user) {
    throw new Error('Unauthorized');
  }
  return session.user;
}

/**
 * Require parent role - throws if not a parent
 */
export async function requireParent() {
  const user = await requireAuth();
  if (user.role !== 'PARENT') {
    throw new Error('Forbidden: Parent role required');
  }
  return user;
}