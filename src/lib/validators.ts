import { z } from 'zod';

// ============================================================================
// User Validation Schemas
// ============================================================================

export const userRoleSchema = z.enum(['PARENT', 'CHILD']);

export const createUserSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(50, 'Username must be at most 50 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password must be at most 100 characters'),
  role: userRoleSchema,
});

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

// ============================================================================
// Task Validation Schemas
// ============================================================================

export const taskStatusSchema = z.enum([
  'SUGGESTED',
  'OPEN',
  'IN_PROGRESS',
  'PENDING_REVIEW',
  'COMPLETED',
  'REJECTED',
]);

export const createTaskSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(100, 'Title must be at most 100 characters'),
  description: z
    .string()
    .max(500, 'Description must be at most 500 characters')
    .optional(),
  points: z
    .number()
    .int('Points must be an integer')
    .min(0, 'Points must be non-negative')
    .max(1000, 'Points must be at most 1000'),
  sharedTask: z.boolean().optional().default(false),
  assignedToId: z.string().uuid().optional(),
});

export const updateTaskSchema = createTaskSchema.partial();

export const claimTaskSchema = z.object({
  assignedToId: z.string().uuid('Invalid user ID'),
});

export const updateTaskStatusSchema = z.object({
  status: taskStatusSchema,
  notes: z.string().max(500).optional(),
  points: z.number().int().min(0).max(1000).optional(),
});

// ============================================================================
// Sprint Validation Schemas
// ============================================================================

export const createSprintSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be at most 100 characters'),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  prizeTitle: z
    .string()
    .min(1, 'Prize title is required')
    .max(100, 'Prize title must be at most 100 characters'),
  prizeDescription: z
    .string()
    .max(500, 'Prize description must be at most 500 characters')
    .optional(),
  prizeImageUrl: z.string().url('Invalid image URL').optional(),
}).refine(
  (data) => data.endDate > data.startDate,
  {
    message: 'End date must be after start date',
    path: ['endDate'],
  }
).refine(
  (data) => {
    const diffMs = data.endDate.getTime() - data.startDate.getTime();
    const diffDays = diffMs / (1000 * 60 * 60 * 24);
    return diffDays <= 90;
  },
  {
    message: 'Sprint duration cannot exceed 90 days',
    path: ['endDate'],
  }
);

export const updateSprintSchema = createSprintSchema.partial();

// ============================================================================
// Points Validation Schemas
// ============================================================================

export const pointsReasonSchema = z.enum([
  'TASK_COMPLETION',
  'MANUAL_ADJUSTMENT',
  'SPRINT_BONUS',
  'PENALTY',
]);

export const awardPointsSchema = z.object({
  userId: z.string().uuid('Invalid user ID'),
  taskId: z.string().uuid('Invalid task ID').optional(),
  points: z
    .number()
    .int('Points must be an integer')
    .refine((n) => n !== 0, 'Points cannot be zero'),
  reason: pointsReasonSchema,
  notes: z.string().max(500, 'Notes must be at most 500 characters').optional(),
});

// ============================================================================
// Notification Validation Schemas
// ============================================================================

export const notificationTypeSchema = z.enum([
  'TASK_SUGGESTED',
  'TASK_APPROVED',
  'TASK_REJECTED',
  'TASK_COMPLETED',
  'COMPLETION_APPROVED',
  'COMPLETION_REJECTED',
  'SPRINT_STARTED',
  'SPRINT_ENDING_SOON',
  'SPRINT_WINNER',
]);

export const actionTypeSchema = z.enum([
  'APPROVE_TASK',
  'REJECT_TASK',
  'APPROVE_COMPLETION',
  'REJECT_COMPLETION',
]);

// ============================================================================
// Query Parameter Schemas
// ============================================================================

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export const taskFilterSchema = z.object({
  status: taskStatusSchema.optional(),
  assignedToId: z.string().uuid().optional(),
  createdById: z.string().uuid().optional(),
  sprintId: z.string().uuid().optional(),
});

export const leaderboardQuerySchema = z.object({
  sprintId: z.string().uuid().optional(),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

// ============================================================================
// Helper Types
// ============================================================================

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type ClaimTaskInput = z.infer<typeof claimTaskSchema>;
export type UpdateTaskStatusInput = z.infer<typeof updateTaskStatusSchema>;
export type CreateSprintInput = z.infer<typeof createSprintSchema>;
export type UpdateSprintInput = z.infer<typeof updateSprintSchema>;
export type AwardPointsInput = z.infer<typeof awardPointsSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
export type TaskFilterInput = z.infer<typeof taskFilterSchema>;
export type LeaderboardQueryInput = z.infer<typeof leaderboardQuerySchema>;
