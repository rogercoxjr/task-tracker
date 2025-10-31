import { User, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';
import { NotFoundError, ValidationError } from '@/lib/errors';

/**
 * Find user by username
 */
export async function findUserByUsername(username: string): Promise<User | null> {
  return prisma.user.findUnique({
    where: { username },
  });
}

/**
 * Find user by email
 */
export async function findUserByEmail(email: string): Promise<User | null> {
  return prisma.user.findUnique({
    where: { email },
  });
}

/**
 * Find user by ID
 */
export async function findUserById(id: string): Promise<User | null> {
  return prisma.user.findUnique({
    where: { id },
  });
}

/**
 * Verify user password
 */
export async function verifyPassword(
  username: string,
  password: string
): Promise<User | null> {
  const user = await findUserByUsername(username);

  if (!user) {
    return null;
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);

  return isValid ? user : null;
}

/**
 * Create a new user
 */
export async function createUser(data: {
  username: string;
  email: string;
  password: string;
  role: UserRole;
}): Promise<User> {
  // Check if username already exists
  const existingUsername = await findUserByUsername(data.username);
  if (existingUsername) {
    throw new ValidationError('Username already exists', 'username');
  }

  // Check if email already exists
  const existingEmail = await findUserByEmail(data.email);
  if (existingEmail) {
    throw new ValidationError('Email already exists', 'email');
  }

  // Hash password
  const passwordHash = await bcrypt.hash(data.password, 10);

  // Create user
  return prisma.user.create({
    data: {
      username: data.username,
      email: data.email,
      passwordHash,
      role: data.role,
    },
  });
}

/**
 * Update user points
 */
export async function updateUserPoints(
  userId: string,
  sprintPoints: number,
  historicalPoints: number
): Promise<User> {
  const user = await findUserById(userId);

  if (!user) {
    throw new NotFoundError('User', userId);
  }

  return prisma.user.update({
    where: { id: userId },
    data: {
      currentSprintPoints: user.currentSprintPoints + sprintPoints,
      totalHistoricalPoints: user.totalHistoricalPoints + historicalPoints,
    },
  });
}

/**
 * Reset sprint points for all users
 */
export async function resetAllSprintPoints(): Promise<void> {
  await prisma.user.updateMany({
    data: {
      currentSprintPoints: 0,
    },
  });
}

/**
 * Get all children users
 */
export async function getAllChildren(): Promise<User[]> {
  return prisma.user.findMany({
    where: { role: UserRole.CHILD },
    orderBy: { username: 'asc' },
  });
}

/**
 * Get all parent users
 */
export async function getAllParents(): Promise<User[]> {
  return prisma.user.findMany({
    where: { role: UserRole.PARENT },
    orderBy: { username: 'asc' },
  });
}

/**
 * Check if user is parent
 */
export function isParent(user: User): boolean {
  return user.role === UserRole.PARENT;
}

/**
 * Check if user is child
 */
export function isChild(user: User): boolean {
  return user.role === UserRole.CHILD;
}
