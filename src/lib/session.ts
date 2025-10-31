import { getServerSession } from 'next-auth';
import { User } from '@prisma/client';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { AuthenticationError } from './errors';
import { findUserById } from '@/models/user.model';

/**
 * Session user type (what's stored in JWT)
 */
export interface SessionUser {
  id: string;
  username: string;
  email: string;
  role: 'PARENT' | 'CHILD';
}

/**
 * Get current session (returns null if not authenticated)
 */
export async function getSession() {
  return getServerSession(authOptions);
}

/**
 * Get current user from session (returns null if not authenticated)
 */
export async function getCurrentUser(): Promise<SessionUser | null> {
  const session = await getSession();

  if (!session?.user) {
    return null;
  }

  return session.user as SessionUser;
}

/**
 * Get current user from database (returns null if not authenticated)
 */
export async function getCurrentUserFromDb(): Promise<User | null> {
  const sessionUser = await getCurrentUser();

  if (!sessionUser) {
    return null;
  }

  return findUserById(sessionUser.id);
}

/**
 * Require authentication (throws if not authenticated)
 */
export async function requireAuth(): Promise<SessionUser> {
  const user = await getCurrentUser();

  if (!user) {
    throw new AuthenticationError('You must be logged in to access this resource');
  }

  return user;
}

/**
 * Require authentication and return full user from database
 */
export async function requireAuthDb(): Promise<User> {
  const user = await getCurrentUserFromDb();

  if (!user) {
    throw new AuthenticationError('You must be logged in to access this resource');
  }

  return user;
}

/**
 * Check if user is authenticated
 */
export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser();
  return user !== null;
}

/**
 * Get user ID from session (throws if not authenticated)
 */
export async function getCurrentUserId(): Promise<string> {
  const user = await requireAuth();
  return user.id;
}
