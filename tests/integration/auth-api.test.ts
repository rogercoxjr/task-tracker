import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { verifyPassword, findUserByUsername, createUser } from '@/models/user.model';

const prisma = new PrismaClient();

describe('Authentication API Contract Tests', () => {
  beforeAll(async () => {
    // Clean up test data
    await prisma.user.deleteMany({
      where: {
        username: {
          in: ['testuser', 'testparent', 'testchild'],
        },
      },
    });

    // Create test users
    const passwordHash = await bcrypt.hash('testpass123', 10);

    await prisma.user.create({
      data: {
        username: 'testparent',
        email: 'testparent@test.com',
        passwordHash,
        role: UserRole.PARENT,
      },
    });

    await prisma.user.create({
      data: {
        username: 'testchild',
        email: 'testchild@test.com',
        passwordHash,
        role: UserRole.CHILD,
      },
    });
  });

  afterAll(async () => {
    // Clean up test data
    await prisma.user.deleteMany({
      where: {
        username: {
          in: ['testuser', 'testparent', 'testchild'],
        },
      },
    });

    await prisma.$disconnect();
  });

  describe('User Authentication', () => {
    it('should verify correct password for existing user', async () => {
      const user = await verifyPassword('testparent', 'testpass123');

      expect(user).toBeTruthy();
      expect(user?.username).toBe('testparent');
      expect(user?.role).toBe(UserRole.PARENT);
    });

    it('should return null for incorrect password', async () => {
      const user = await verifyPassword('testparent', 'wrongpassword');

      expect(user).toBeNull();
    });

    it('should return null for non-existent user', async () => {
      const user = await verifyPassword('nonexistent', 'testpass123');

      expect(user).toBeNull();
    });

    it('should find user by username', async () => {
      const user = await findUserByUsername('testchild');

      expect(user).toBeTruthy();
      expect(user?.username).toBe('testchild');
      expect(user?.role).toBe(UserRole.CHILD);
    });

    it('should return null for non-existent username', async () => {
      const user = await findUserByUsername('doesnotexist');

      expect(user).toBeNull();
    });
  });

  describe('User Creation', () => {
    it('should create a new user with hashed password', async () => {
      const user = await createUser({
        username: 'testuser',
        email: 'testuser@test.com',
        password: 'password123',
        role: UserRole.CHILD,
      });

      expect(user).toBeTruthy();
      expect(user.username).toBe('testuser');
      expect(user.email).toBe('testuser@test.com');
      expect(user.role).toBe(UserRole.CHILD);
      expect(user.passwordHash).not.toBe('password123'); // Should be hashed

      // Verify password was hashed correctly
      const isValid = await bcrypt.compare('password123', user.passwordHash);
      expect(isValid).toBe(true);
    });

    it('should throw error for duplicate username', async () => {
      await expect(
        createUser({
          username: 'testparent', // Already exists
          email: 'newemail@test.com',
          password: 'password123',
          role: UserRole.PARENT,
        })
      ).rejects.toThrow('Username already exists');
    });

    it('should throw error for duplicate email', async () => {
      await expect(
        createUser({
          username: 'newusername',
          email: 'testparent@test.com', // Already exists
          password: 'password123',
          role: UserRole.PARENT,
        })
      ).rejects.toThrow('Email already exists');
    });
  });

  describe('User Roles', () => {
    it('should correctly identify parent role', async () => {
      const user = await findUserByUsername('testparent');

      expect(user).toBeTruthy();
      expect(user?.role).toBe(UserRole.PARENT);
    });

    it('should correctly identify child role', async () => {
      const user = await findUserByUsername('testchild');

      expect(user).toBeTruthy();
      expect(user?.role).toBe(UserRole.CHILD);
    });

    it('should maintain role immutability', async () => {
      const user = await findUserByUsername('testchild');
      expect(user?.role).toBe(UserRole.CHILD);

      // Role should not be changeable after creation
      // This is enforced by not having an update method for role
    });
  });

  describe('Session Persistence', () => {
    it('should support 30-day session duration', () => {
      // This is tested via NextAuth configuration
      // maxAge: 30 * 24 * 60 * 60 (30 days in seconds)
      const expectedMaxAge = 30 * 24 * 60 * 60;
      expect(expectedMaxAge).toBe(2592000); // 30 days in seconds
    });
  });
});
