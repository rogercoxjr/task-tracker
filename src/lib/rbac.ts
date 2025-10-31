import { User, UserRole } from '@prisma/client';
import { AuthorizationError } from './errors';

/**
 * Permission definitions
 */
export enum Permission {
  // Task permissions
  CREATE_TASK = 'CREATE_TASK',
  APPROVE_TASK = 'APPROVE_TASK',
  CLAIM_TASK = 'CLAIM_TASK',
  COMPLETE_TASK = 'COMPLETE_TASK',
  REVIEW_TASK = 'REVIEW_TASK',
  DELETE_TASK = 'DELETE_TASK',

  // Sprint permissions
  CREATE_SPRINT = 'CREATE_SPRINT',
  UPDATE_SPRINT = 'UPDATE_SPRINT',
  DELETE_SPRINT = 'DELETE_SPRINT',
  VIEW_ALL_SPRINTS = 'VIEW_ALL_SPRINTS',

  // Points permissions
  AWARD_POINTS = 'AWARD_POINTS',
  ADJUST_POINTS = 'ADJUST_POINTS',
  VIEW_ALL_POINTS = 'VIEW_ALL_POINTS',

  // User permissions
  VIEW_ALL_USERS = 'VIEW_ALL_USERS',
  MANAGE_USERS = 'MANAGE_USERS',

  // Audit permissions
  VIEW_AUDIT_LOGS = 'VIEW_AUDIT_LOGS',
}

/**
 * Role-based permission mapping
 */
const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  [UserRole.PARENT]: [
    // Parents can do everything
    Permission.CREATE_TASK,
    Permission.APPROVE_TASK,
    Permission.REVIEW_TASK,
    Permission.DELETE_TASK,
    Permission.CREATE_SPRINT,
    Permission.UPDATE_SPRINT,
    Permission.DELETE_SPRINT,
    Permission.VIEW_ALL_SPRINTS,
    Permission.AWARD_POINTS,
    Permission.ADJUST_POINTS,
    Permission.VIEW_ALL_POINTS,
    Permission.VIEW_ALL_USERS,
    Permission.MANAGE_USERS,
    Permission.VIEW_AUDIT_LOGS,
  ],
  [UserRole.CHILD]: [
    // Children have limited permissions
    Permission.CREATE_TASK, // Can suggest tasks
    Permission.CLAIM_TASK,
    Permission.COMPLETE_TASK,
  ],
};

/**
 * Check if user has a specific permission
 */
export function hasPermission(user: User, permission: Permission): boolean {
  const permissions = ROLE_PERMISSIONS[user.role];
  return permissions.includes(permission);
}

/**
 * Check if user has any of the specified permissions
 */
export function hasAnyPermission(user: User, permissions: Permission[]): boolean {
  return permissions.some((permission) => hasPermission(user, permission));
}

/**
 * Check if user has all of the specified permissions
 */
export function hasAllPermissions(user: User, permissions: Permission[]): boolean {
  return permissions.every((permission) => hasPermission(user, permission));
}

/**
 * Require user to have a specific permission (throws if not authorized)
 */
export function requirePermission(user: User, permission: Permission): void {
  if (!hasPermission(user, permission)) {
    throw new AuthorizationError(
      `You do not have permission to ${permission.toLowerCase().replace(/_/g, ' ')}`
    );
  }
}

/**
 * Require user to have any of the specified permissions
 */
export function requireAnyPermission(user: User, permissions: Permission[]): void {
  if (!hasAnyPermission(user, permissions)) {
    throw new AuthorizationError('You do not have the required permissions');
  }
}

/**
 * Require user to have all of the specified permissions
 */
export function requireAllPermissions(user: User, permissions: Permission[]): void {
  if (!hasAllPermissions(user, permissions)) {
    throw new AuthorizationError('You do not have all the required permissions');
  }
}

/**
 * Check if user is a parent
 */
export function isParent(user: User): boolean {
  return user.role === UserRole.PARENT;
}

/**
 * Check if user is a child
 */
export function isChild(user: User): boolean {
  return user.role === UserRole.CHILD;
}

/**
 * Require user to be a parent
 */
export function requireParent(user: User): void {
  if (!isParent(user)) {
    throw new AuthorizationError('This action requires parent privileges');
  }
}

/**
 * Require user to be a child
 */
export function requireChild(user: User): void {
  if (!isChild(user)) {
    throw new AuthorizationError('This action requires child privileges');
  }
}

/**
 * Check if user owns a resource
 */
export function isOwner(user: User, ownerId: string): boolean {
  return user.id === ownerId;
}

/**
 * Require user to be the owner of a resource
 */
export function requireOwner(user: User, ownerId: string, resource: string = 'resource'): void {
  if (!isOwner(user, ownerId)) {
    throw new AuthorizationError(`You can only access your own ${resource}`);
  }
}

/**
 * Check if user can access resource (owner or parent)
 */
export function canAccess(user: User, ownerId: string): boolean {
  return isParent(user) || isOwner(user, ownerId);
}

/**
 * Require user to be able to access resource (owner or parent)
 */
export function requireAccess(user: User, ownerId: string, resource: string = 'resource'): void {
  if (!canAccess(user, ownerId)) {
    throw new AuthorizationError(`You do not have access to this ${resource}`);
  }
}
