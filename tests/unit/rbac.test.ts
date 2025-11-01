import { describe, it, expect } from 'vitest';
import { User, UserRole } from '@prisma/client';
import {
  Permission,
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  requirePermission,
  requireAnyPermission,
  requireAllPermissions,
  isParent,
  isChild,
  requireParent,
  requireChild,
  isOwner,
  requireOwner,
  canAccess,
  requireAccess,
} from '@/lib/rbac';

// Mock users for testing
const mockParent: User = {
  id: 'parent-123',
  username: 'testparent',
  email: 'parent@test.com',
  passwordHash: 'hash',
  role: UserRole.PARENT,
  totalHistoricalPoints: 0,
  currentSprintPoints: 0,
  createdAt: new Date(),
  updatedAt: new Date(),
};

const mockChild: User = {
  id: 'child-123',
  username: 'testchild',
  email: 'child@test.com',
  passwordHash: 'hash',
  role: UserRole.CHILD,
  totalHistoricalPoints: 100,
  currentSprintPoints: 50,
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe('RBAC Unit Tests', () => {
  describe('Permission Checks', () => {
    it('should grant parents all permissions', () => {
      expect(hasPermission(mockParent, Permission.CREATE_TASK)).toBe(true);
      expect(hasPermission(mockParent, Permission.APPROVE_TASK)).toBe(true);
      expect(hasPermission(mockParent, Permission.REVIEW_TASK)).toBe(true);
      expect(hasPermission(mockParent, Permission.DELETE_TASK)).toBe(true);
      expect(hasPermission(mockParent, Permission.CREATE_SPRINT)).toBe(true);
      expect(hasPermission(mockParent, Permission.AWARD_POINTS)).toBe(true);
      expect(hasPermission(mockParent, Permission.VIEW_AUDIT_LOGS)).toBe(true);
    });

    it('should grant children limited permissions', () => {
      expect(hasPermission(mockChild, Permission.CREATE_TASK)).toBe(true); // Can suggest
      expect(hasPermission(mockChild, Permission.CLAIM_TASK)).toBe(true);
      expect(hasPermission(mockChild, Permission.COMPLETE_TASK)).toBe(true);

      // Children cannot do these
      expect(hasPermission(mockChild, Permission.APPROVE_TASK)).toBe(false);
      expect(hasPermission(mockChild, Permission.REVIEW_TASK)).toBe(false);
      expect(hasPermission(mockChild, Permission.DELETE_TASK)).toBe(false);
      expect(hasPermission(mockChild, Permission.CREATE_SPRINT)).toBe(false);
      expect(hasPermission(mockChild, Permission.AWARD_POINTS)).toBe(false);
    });

    it('should check for any permission', () => {
      expect(
        hasAnyPermission(mockChild, [
          Permission.APPROVE_TASK,
          Permission.CLAIM_TASK,
        ])
      ).toBe(true); // Has CLAIM_TASK

      expect(
        hasAnyPermission(mockChild, [
          Permission.APPROVE_TASK,
          Permission.CREATE_SPRINT,
        ])
      ).toBe(false); // Has neither
    });

    it('should check for all permissions', () => {
      expect(
        hasAllPermissions(mockParent, [
          Permission.CREATE_TASK,
          Permission.APPROVE_TASK,
        ])
      ).toBe(true); // Has both

      expect(
        hasAllPermissions(mockChild, [
          Permission.CREATE_TASK,
          Permission.APPROVE_TASK,
        ])
      ).toBe(false); // Missing APPROVE_TASK
    });
  });

  describe('Permission Requirements', () => {
    it('should pass when user has permission', () => {
      expect(() => {
        requirePermission(mockParent, Permission.CREATE_SPRINT);
      }).not.toThrow();
    });

    it('should throw when user lacks permission', () => {
      expect(() => {
        requirePermission(mockChild, Permission.CREATE_SPRINT);
      }).toThrow('You do not have permission');
    });

    it('should pass when user has any required permission', () => {
      expect(() => {
        requireAnyPermission(mockChild, [
          Permission.CLAIM_TASK,
          Permission.APPROVE_TASK,
        ]);
      }).not.toThrow();
    });

    it('should throw when user lacks all required permissions', () => {
      expect(() => {
        requireAllPermissions(mockChild, [
          Permission.CREATE_TASK,
          Permission.APPROVE_TASK,
        ]);
      }).toThrow('You do not have all the required permissions');
    });
  });

  describe('Role Checks', () => {
    it('should correctly identify parent role', () => {
      expect(isParent(mockParent)).toBe(true);
      expect(isParent(mockChild)).toBe(false);
    });

    it('should correctly identify child role', () => {
      expect(isChild(mockChild)).toBe(true);
      expect(isChild(mockParent)).toBe(false);
    });

    it('should require parent role', () => {
      expect(() => requireParent(mockParent)).not.toThrow();
      expect(() => requireParent(mockChild)).toThrow(
        'This action requires parent privileges'
      );
    });

    it('should require child role', () => {
      expect(() => requireChild(mockChild)).not.toThrow();
      expect(() => requireChild(mockParent)).toThrow(
        'This action requires child privileges'
      );
    });
  });

  describe('Ownership Checks', () => {
    it('should correctly identify owner', () => {
      expect(isOwner(mockChild, 'child-123')).toBe(true);
      expect(isOwner(mockChild, 'other-123')).toBe(false);
    });

    it('should require ownership', () => {
      expect(() => requireOwner(mockChild, 'child-123')).not.toThrow();
      expect(() => requireOwner(mockChild, 'other-123')).toThrow(
        'You can only access your own'
      );
    });

    it('should allow parents to access any resource', () => {
      expect(canAccess(mockParent, 'any-id')).toBe(true);
      expect(canAccess(mockChild, 'child-123')).toBe(true);
      expect(canAccess(mockChild, 'other-123')).toBe(false);
    });

    it('should require access (owner or parent)', () => {
      expect(() => requireAccess(mockParent, 'any-id')).not.toThrow();
      expect(() => requireAccess(mockChild, 'child-123')).not.toThrow();
      expect(() => requireAccess(mockChild, 'other-123')).toThrow(
        'You do not have access to this'
      );
    });
  });
});
