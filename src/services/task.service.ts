import prisma from '@/lib/prisma';
import { Task, TaskStatus, TaskLog, TaskLogAction, User, UserRole } from '@prisma/client';
import { NotFoundError, ValidationError, ForbiddenError } from '@/lib/errors';

/**
 * Task Service
 * Handles all business logic for task management, workflow state transitions,
 * and audit logging.
 */

export interface CreateTaskInput {
  title: string;
  description?: string;
  points?: number;
  assignedToId?: string;
  sprintId?: string;
  sharedTask?: boolean;
  photoUrl?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  points?: number;
  photoUrl?: string;
}

export interface TaskWithRelations extends Task {
  createdBy: User;
  approvedBy: User | null;
  assignedTo: User | null;
  logs?: TaskLog[];
}

/**
 * Create a new task
 * Children create SUGGESTED tasks, parents create OPEN tasks
 */
export async function createTask(
  input: CreateTaskInput,
  creatorId: string,
  creatorRole: UserRole
): Promise<Task> {
  // Validate title
  if (!input.title || input.title.trim().length === 0) {
    throw new ValidationError('Title is required', 'title');
  }

  if (input.title.length > 100) {
    throw new ValidationError('Title must be 100 characters or less', 'title');
  }

  // Validate description
  if (input.description && input.description.length > 500) {
    throw new ValidationError('Description must be 500 characters or less', 'description');
  }

  // Determine task status and points based on creator role
  const isParent = creatorRole === UserRole.PARENT;
  const status = isParent ? TaskStatus.OPEN : TaskStatus.SUGGESTED;
  const points = isParent && input.points !== undefined ? input.points : 0;

  // Create task
  const task = await prisma.task.create({
    data: {
      title: input.title.trim(),
      description: input.description?.trim() || null,
      status,
      points,
      sharedTask: input.sharedTask || false,
      photoUrl: input.photoUrl || null,
      createdById: creatorId,
      approvedById: isParent ? creatorId : null,
      approvedAt: isParent ? new Date() : null,
      assignedToId: input.assignedToId || null,
      sprintId: input.sprintId || null,
    },
  });

  // Create audit log
  const action = isParent ? TaskLogAction.APPROVED : TaskLogAction.SUGGESTED;
  const notes = isParent
    ? `Parent created task with ${points} points`
    : 'Child suggested new task';

  await createTaskLog(task.id, creatorId, action, notes);

  return task;
}

/**
 * Get task by ID with relationships
 */
export async function getTaskById(
  taskId: string,
  userId: string,
  userRole: UserRole
): Promise<TaskWithRelations> {
  const task = await prisma.task.findUnique({
    where: { id: taskId, deletedAt: null },
    include: {
      createdBy: true,
      approvedBy: true,
      assignedTo: true,
      sprint: true,
    },
  });

  if (!task) {
    throw new NotFoundError('Task', taskId);
  }

  // Authorization: Children can only see their own tasks or open tasks
  if (userRole === UserRole.CHILD) {
    const isCreator = task.createdById === userId;
    const isAssignee = task.assignedToId === userId;
    const isAvailable = task.status === TaskStatus.OPEN;

    if (!isCreator && !isAssignee && !isAvailable) {
      throw new ForbiddenError('You do not have permission to view this task');
    }
  }

  return task as TaskWithRelations;
}

/**
 * List tasks with filtering
 */
export async function listTasks(
  userId: string,
  userRole: UserRole,
  filters: {
    status?: TaskStatus;
    assignedToId?: string;
    sprintId?: string;
    limit?: number;
    offset?: number;
  } = {}
): Promise<{ tasks: Task[]; total: number }> {
  const { status, assignedToId, sprintId, limit = 50, offset = 0 } = filters;

  // Build where clause based on role
  const where: any = {
    deletedAt: null,
  };

  // Role-based filtering
  if (userRole === UserRole.CHILD) {
    // Children see: their own tasks, tasks assigned to them, or OPEN tasks
    where.OR = [
      { createdById: userId },
      { assignedToId: userId },
      { status: TaskStatus.OPEN },
    ];
  }

  // Apply additional filters
  if (status) {
    where.status = status;
  }

  if (assignedToId) {
    // Only parents can filter by assignee
    if (userRole !== UserRole.PARENT) {
      throw new ForbiddenError('Only parents can filter by assignee');
    }
    where.assignedToId = assignedToId;
  }

  if (sprintId) {
    where.sprintId = sprintId;
  }

  // Get total count
  const total = await prisma.task.count({ where });

  // Get tasks
  const tasks = await prisma.task.findMany({
    where,
    orderBy: [{ createdAt: 'desc' }],
    skip: offset,
    take: Math.min(limit, 100), // Cap at 100
    include: {
      createdBy: true,
      assignedTo: true,
      sprint: true,
    },
  });

  return { tasks, total };
}

/**
 * Claim a task (OPEN → IN_PROGRESS)
 */
export async function claimTask(taskId: string, userId: string): Promise<Task> {
  const task = await prisma.task.findUnique({ where: { id: taskId } });

  if (!task) {
    throw new NotFoundError('Task', taskId);
  }

  // Validate state transition
  if (task.status !== TaskStatus.OPEN) {
    throw new ValidationError(
      `Cannot claim task with status ${task.status}. Task must be OPEN.`,
      'status'
    );
  }

  // Check if already assigned (for non-shared tasks)
  if (task.assignedToId && !task.sharedTask) {
    throw new ValidationError('Task is already claimed by another user', 'assignedToId');
  }

  // Update task
  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: {
      status: TaskStatus.IN_PROGRESS,
      assignedToId: userId,
      claimedAt: new Date(),
    },
  });

  // Create audit log
  await createTaskLog(taskId, userId, TaskLogAction.CLAIMED, 'Task claimed by child');

  return updatedTask;
}

/**
 * Unclaim a task (IN_PROGRESS → OPEN)
 */
export async function unclaimTask(taskId: string, userId: string): Promise<Task> {
  const task = await prisma.task.findUnique({ where: { id: taskId } });

  if (!task) {
    throw new NotFoundError('Task', taskId);
  }

  // Authorization: Only the assigned user can unclaim
  if (task.assignedToId !== userId) {
    throw new ForbiddenError('You can only unclaim tasks assigned to you');
  }

  // Validate state transition
  if (task.status !== TaskStatus.IN_PROGRESS) {
    throw new ValidationError(
      `Cannot unclaim task with status ${task.status}. Task must be IN_PROGRESS.`,
      'status'
    );
  }

  // Update task
  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: {
      status: TaskStatus.OPEN,
      assignedToId: null,
      claimedAt: null,
    },
  });

  // Create audit log
  await createTaskLog(taskId, userId, TaskLogAction.UNCLAIMED, 'Child unclaimed task');

  return updatedTask;
}

/**
 * Mark task as complete (IN_PROGRESS → PENDING_REVIEW)
 */
export async function completeTask(
  taskId: string,
  userId: string,
  notes?: string
): Promise<Task> {
  const task = await prisma.task.findUnique({ where: { id: taskId } });

  if (!task) {
    throw new NotFoundError('Task', taskId);
  }

  // Authorization: Only the assigned user can mark complete
  if (task.assignedToId !== userId) {
    throw new ForbiddenError('You can only complete tasks assigned to you');
  }

  // Validate state transition
  if (task.status !== TaskStatus.IN_PROGRESS) {
    throw new ValidationError(
      `Cannot complete task with status ${task.status}. Task must be IN_PROGRESS.`,
      'status'
    );
  }

  // Update task
  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: {
      status: TaskStatus.PENDING_REVIEW,
      completedAt: new Date(),
    },
  });

  // Create audit log
  await createTaskLog(
    taskId,
    userId,
    TaskLogAction.COMPLETED,
    notes || 'Child marked task as complete'
  );

  return updatedTask;
}

/**
 * Approve task suggestion (SUGGESTED → OPEN)
 */
export async function approveTaskSuggestion(
  taskId: string,
  parentId: string,
  points: number,
  notes?: string
): Promise<Task> {
  const task = await prisma.task.findUnique({ where: { id: taskId } });

  if (!task) {
    throw new NotFoundError('Task', taskId);
  }

  // Validate state transition
  if (task.status !== TaskStatus.SUGGESTED) {
    throw new ValidationError(
      `Cannot approve task with status ${task.status}. Task must be SUGGESTED.`,
      'status'
    );
  }

  // Validate points
  if (points < 0) {
    throw new ValidationError('Points must be non-negative', 'points');
  }

  // Update task
  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: {
      status: TaskStatus.OPEN,
      points,
      approvedById: parentId,
      approvedAt: new Date(),
    },
  });

  // Create audit log
  await createTaskLog(
    taskId,
    parentId,
    TaskLogAction.APPROVED,
    notes || `Parent approved task with ${points} points`
  );

  return updatedTask;
}

/**
 * Reject task suggestion (SUGGESTED → REJECTED)
 */
export async function rejectTaskSuggestion(
  taskId: string,
  parentId: string,
  notes?: string
): Promise<Task> {
  const task = await prisma.task.findUnique({ where: { id: taskId } });

  if (!task) {
    throw new NotFoundError('Task', taskId);
  }

  // Validate state transition
  if (task.status !== TaskStatus.SUGGESTED) {
    throw new ValidationError(
      `Cannot reject task with status ${task.status}. Task must be SUGGESTED.`,
      'status'
    );
  }

  // Update task
  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: {
      status: TaskStatus.REJECTED,
    },
  });

  // Create audit log
  await createTaskLog(taskId, parentId, TaskLogAction.REJECTED, notes || 'Parent rejected suggestion');

  return updatedTask;
}

/**
 * Approve task completion (PENDING_REVIEW → COMPLETED)
 */
export async function approveTaskCompletion(
  taskId: string,
  parentId: string,
  notes?: string
): Promise<Task> {
  const task = await prisma.task.findUnique({ where: { id: taskId } });

  if (!task) {
    throw new NotFoundError('Task', taskId);
  }

  // Validate state transition
  if (task.status !== TaskStatus.PENDING_REVIEW) {
    throw new ValidationError(
      `Cannot approve completion for task with status ${task.status}. Task must be PENDING_REVIEW.`,
      'status'
    );
  }

  // Update task
  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: {
      status: TaskStatus.COMPLETED,
      reviewedAt: new Date(),
    },
  });

  // Create audit log
  await createTaskLog(
    taskId,
    parentId,
    TaskLogAction.INSPECTED_APPROVED,
    notes || 'Parent approved task completion'
  );

  return updatedTask;
}

/**
 * Reject task completion (PENDING_REVIEW → IN_PROGRESS)
 */
export async function rejectTaskCompletion(
  taskId: string,
  parentId: string,
  notes?: string
): Promise<Task> {
  const task = await prisma.task.findUnique({ where: { id: taskId } });

  if (!task) {
    throw new NotFoundError('Task', taskId);
  }

  // Validate state transition
  if (task.status !== TaskStatus.PENDING_REVIEW) {
    throw new ValidationError(
      `Cannot reject completion for task with status ${task.status}. Task must be PENDING_REVIEW.`,
      'status'
    );
  }

  // Update task
  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: {
      status: TaskStatus.IN_PROGRESS,
      completedAt: null,
    },
  });

  // Create audit log
  await createTaskLog(
    taskId,
    parentId,
    TaskLogAction.INSPECTED_REJECTED,
    notes || 'Parent rejected task completion - needs rework'
  );

  return updatedTask;
}

/**
 * Update task details
 */
export async function updateTask(
  taskId: string,
  userId: string,
  userRole: UserRole,
  input: UpdateTaskInput
): Promise<Task> {
  const task = await prisma.task.findUnique({ where: { id: taskId } });

  if (!task) {
    throw new NotFoundError('Task', taskId);
  }

  // Authorization: Only parent or creator can update
  if (userRole !== UserRole.PARENT && task.createdById !== userId) {
    throw new ForbiddenError('You do not have permission to update this task');
  }

  // Validate input
  if (input.title && input.title.length > 100) {
    throw new ValidationError('Title must be 100 characters or less', 'title');
  }

  if (input.description && input.description.length > 500) {
    throw new ValidationError('Description must be 500 characters or less', 'description');
  }

  if (input.points !== undefined && input.points < 0) {
    throw new ValidationError('Points must be non-negative', 'points');
  }

  // Update task
  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: {
      ...(input.title && { title: input.title.trim() }),
      ...(input.description !== undefined && { description: input.description.trim() || null }),
      ...(input.points !== undefined && userRole === UserRole.PARENT && { points: input.points }),
      ...(input.photoUrl !== undefined && { photoUrl: input.photoUrl }),
    },
  });

  // Create audit log if points were adjusted
  if (input.points !== undefined && input.points !== task.points) {
    await createTaskLog(
      taskId,
      userId,
      TaskLogAction.POINTS_ADJUSTED,
      `Points adjusted from ${task.points} to ${input.points}`
    );
  }

  return updatedTask;
}

/**
 * Soft delete a task
 */
export async function deleteTask(taskId: string, parentId: string): Promise<void> {
  const task = await prisma.task.findUnique({ where: { id: taskId } });

  if (!task) {
    throw new NotFoundError('Task', taskId);
  }

  // Soft delete
  await prisma.task.update({
    where: { id: taskId },
    data: {
      deletedAt: new Date(),
    },
  });

  // Create audit log
  await createTaskLog(taskId, parentId, TaskLogAction.REJECTED, 'Task deleted by parent');
}

/**
 * Get task audit logs
 */
export async function getTaskLogs(taskId: string): Promise<TaskLog[]> {
  const task = await prisma.task.findUnique({ where: { id: taskId } });

  if (!task) {
    throw new NotFoundError('Task', taskId);
  }

  return prisma.taskLog.findMany({
    where: { taskId },
    orderBy: { timestamp: 'asc' },
    include: {
      user: true,
    },
  });
}

/**
 * Create a task log entry
 */
async function createTaskLog(
  taskId: string,
  userId: string,
  action: TaskLogAction,
  notes?: string
): Promise<TaskLog> {
  return prisma.taskLog.create({
    data: {
      taskId,
      userId,
      action,
      notes: notes || null,
    },
  });
}
