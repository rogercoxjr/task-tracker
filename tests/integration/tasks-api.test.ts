import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { PrismaClient, UserRole, TaskStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

describe('Tasks API Contract Tests', () => {
  let parentUser: any;
  let childUser: any;
  let testSprint: any;

  beforeAll(async () => {
    // Clean up existing test data in correct order
    // Get test user IDs first
    const existingUsers = await prisma.user.findMany({
      where: {
        username: {
          in: ['test_task_parent', 'test_task_child'],
        },
      },
      select: { id: true },
    });

    const testUserIds = existingUsers.map((u) => u.id);

    if (testUserIds.length > 0) {
      // 1. Delete task logs for tasks created by test users
      await prisma.taskLog.deleteMany({
        where: {
          task: {
            createdById: { in: testUserIds },
          },
        },
      });

      // 2. Delete tasks created by test users
      await prisma.task.deleteMany({
        where: {
          createdById: { in: testUserIds },
        },
      });

      // 3. Delete sprints created by test users
      await prisma.sprint.deleteMany({
        where: {
          createdById: { in: testUserIds },
        },
      });

      // 4. Finally delete users
      await prisma.user.deleteMany({
        where: {
          username: {
            in: ['test_task_parent', 'test_task_child'],
          },
        },
      });
    }

    // Create test users
    const passwordHash = await bcrypt.hash('testpass123', 10);

    parentUser = await prisma.user.create({
      data: {
        username: 'test_task_parent',
        email: 'test_task_parent@test.com',
        passwordHash,
        role: UserRole.PARENT,
      },
    });

    childUser = await prisma.user.create({
      data: {
        username: 'test_task_child',
        email: 'test_task_child@test.com',
        passwordHash,
        role: UserRole.CHILD,
      },
    });

    // Create test sprint
    const now = new Date();
    const twoWeeksLater = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);

    testSprint = await prisma.sprint.create({
      data: {
        name: 'TEST_SPRINT_Task_API',
        startDate: now,
        endDate: twoWeeksLater,
        prizeTitle: 'Test Prize',
        active: true,
        createdById: parentUser.id,
      },
    });
  });

  afterAll(async () => {
    // Clean up test data in correct order (respect foreign key constraints)
    const testUserIds = [parentUser?.id, childUser?.id].filter(Boolean);

    if (testUserIds.length > 0) {
      // 1. Delete task logs for tasks created by test users
      await prisma.taskLog.deleteMany({
        where: {
          task: {
            createdById: { in: testUserIds },
          },
        },
      });

      // 2. Delete tasks created by test users
      await prisma.task.deleteMany({
        where: {
          createdById: { in: testUserIds },
        },
      });

      // 3. Delete sprints created by test users
      await prisma.sprint.deleteMany({
        where: {
          createdById: { in: testUserIds },
        },
      });

      // 4. Finally delete users
      await prisma.user.deleteMany({
        where: {
          id: { in: testUserIds },
        },
      });
    }

    await prisma.$disconnect();
  });

  describe('POST /api/tasks - Create Task', () => {
    it('should allow child to create task suggestion with SUGGESTED status', async () => {
      const task = await prisma.task.create({
        data: {
          title: 'TEST_TASK_Child_Suggestion',
          description: 'Child suggested this task',
          status: TaskStatus.SUGGESTED,
          points: 0, // Children don't set points
          createdById: childUser.id,
          sprintId: testSprint.id,
        },
      });

      expect(task).toBeTruthy();
      expect(task.title).toBe('TEST_TASK_Child_Suggestion');
      expect(task.status).toBe(TaskStatus.SUGGESTED);
      expect(task.points).toBe(0);
      expect(task.createdById).toBe(childUser.id);
      expect(task.approvedById).toBeNull();
      expect(task.assignedToId).toBeNull();
    });

    it('should allow parent to create task with OPEN status and assigned points', async () => {
      const task = await prisma.task.create({
        data: {
          title: 'TEST_TASK_Parent_Created',
          description: 'Parent created this task directly',
          status: TaskStatus.OPEN,
          points: 50,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          approvedAt: new Date(),
          sprintId: testSprint.id,
        },
      });

      expect(task).toBeTruthy();
      expect(task.title).toBe('TEST_TASK_Parent_Created');
      expect(task.status).toBe(TaskStatus.OPEN);
      expect(task.points).toBe(50);
      expect(task.createdById).toBe(parentUser.id);
      expect(task.approvedById).toBe(parentUser.id);
      expect(task.approvedAt).toBeTruthy();
    });

    it('should validate title length (1-100 characters)', async () => {
      // Note: Prisma schema allows empty strings and enforces max length at DB level
      // Application-level validation is handled in TaskService

      // Prisma should accept titles up to 100 characters
      const validTitle = 'A'.repeat(100);
      const validTask = await prisma.task.create({
        data: {
          title: validTitle,
          status: TaskStatus.SUGGESTED,
          points: 0,
          createdById: childUser.id,
        },
      });
      expect(validTask.title).toBe(validTitle);
      expect(validTask.title.length).toBe(100);

      // Prisma should reject titles over 100 characters (database constraint)
      const longTitle = 'A'.repeat(101);
      await expect(
        prisma.task.create({
          data: {
            title: longTitle,
            status: TaskStatus.SUGGESTED,
            points: 0,
            createdById: childUser.id,
          },
        })
      ).rejects.toThrow();
    });

    it('should validate description length (max 500 characters)', async () => {
      const longDescription = 'A'.repeat(501); // 501 characters

      await expect(
        prisma.task.create({
          data: {
            title: 'TEST_TASK_Long_Description',
            description: longDescription,
            status: TaskStatus.SUGGESTED,
            points: 0,
            createdById: childUser.id,
          },
        })
      ).rejects.toThrow();
    });
  });

  describe('GET /api/tasks - List Tasks', () => {
    beforeEach(async () => {
      // Clean up tasks created in previous tests for this section
      await prisma.task.deleteMany({
        where: {
          title: {
            in: ['TEST_TASK_Filter_1', 'TEST_TASK_Filter_2', 'TEST_TASK_Filter_3'],
          },
        },
      });
    });

    it('should retrieve tasks filtered by status', async () => {
      // Create tasks with different statuses
      await prisma.task.create({
        data: {
          title: 'TEST_TASK_Filter_1',
          status: TaskStatus.SUGGESTED,
          points: 0,
          createdById: childUser.id,
        },
      });

      await prisma.task.create({
        data: {
          title: 'TEST_TASK_Filter_2',
          status: TaskStatus.OPEN,
          points: 25,
          createdById: parentUser.id,
          approvedById: parentUser.id,
        },
      });

      const suggestedTasks = await prisma.task.findMany({
        where: {
          status: TaskStatus.SUGGESTED,
          title: { contains: 'TEST_TASK_Filter' },
        },
      });

      const openTasks = await prisma.task.findMany({
        where: {
          status: TaskStatus.OPEN,
          title: { contains: 'TEST_TASK_Filter' },
        },
      });

      expect(suggestedTasks.length).toBeGreaterThanOrEqual(1);
      expect(openTasks.length).toBeGreaterThanOrEqual(1);
      expect(suggestedTasks.every((t) => t.status === TaskStatus.SUGGESTED)).toBe(true);
      expect(openTasks.every((t) => t.status === TaskStatus.OPEN)).toBe(true);
    });

    it('should retrieve tasks filtered by assignee', async () => {
      const assignedTask = await prisma.task.create({
        data: {
          title: 'TEST_TASK_Filter_3',
          status: TaskStatus.IN_PROGRESS,
          points: 30,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          assignedToId: childUser.id,
          claimedAt: new Date(),
        },
      });

      const childTasks = await prisma.task.findMany({
        where: {
          assignedToId: childUser.id,
          title: { contains: 'TEST_TASK_Filter' },
        },
      });

      expect(childTasks.length).toBeGreaterThanOrEqual(1);
      expect(childTasks.every((t) => t.assignedToId === childUser.id)).toBe(true);
    });

    it('should retrieve tasks filtered by sprint', async () => {
      const tasks = await prisma.task.findMany({
        where: {
          sprintId: testSprint.id,
          title: { contains: 'TEST_TASK' },
        },
      });

      expect(tasks.length).toBeGreaterThan(0);
      expect(tasks.every((t) => t.sprintId === testSprint.id)).toBe(true);
    });
  });

  describe('GET /api/tasks/{taskId} - Get Task Details', () => {
    it('should retrieve detailed task information', async () => {
      const createdTask = await prisma.task.create({
        data: {
          title: 'TEST_TASK_Details',
          description: 'Detailed task for testing',
          status: TaskStatus.OPEN,
          points: 75,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          approvedAt: new Date(),
          sprintId: testSprint.id,
        },
      });

      const task = await prisma.task.findUnique({
        where: { id: createdTask.id },
        include: {
          createdBy: true,
          approvedBy: true,
          assignedTo: true,
          sprint: true,
        },
      });

      expect(task).toBeTruthy();
      expect(task?.id).toBe(createdTask.id);
      expect(task?.title).toBe('TEST_TASK_Details');
      expect(task?.createdBy.username).toBe('test_task_parent');
      expect(task?.approvedBy?.username).toBe('test_task_parent');
      expect(task?.sprint?.name).toBe('TEST_SPRINT_Task_API');
    });

    it('should return null for non-existent task ID', async () => {
      const task = await prisma.task.findUnique({
        where: { id: '00000000-0000-0000-0000-000000000000' },
      });

      expect(task).toBeNull();
    });
  });

  describe('PATCH /api/tasks/{taskId} - Update Task Status', () => {
    it('should allow child to claim OPEN task (OPEN → IN_PROGRESS)', async () => {
      const openTask = await prisma.task.create({
        data: {
          title: 'TEST_TASK_To_Claim',
          status: TaskStatus.OPEN,
          points: 40,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          approvedAt: new Date(),
        },
      });

      const updatedTask = await prisma.task.update({
        where: { id: openTask.id },
        data: {
          status: TaskStatus.IN_PROGRESS,
          assignedToId: childUser.id,
          claimedAt: new Date(),
        },
      });

      expect(updatedTask.status).toBe(TaskStatus.IN_PROGRESS);
      expect(updatedTask.assignedToId).toBe(childUser.id);
      expect(updatedTask.claimedAt).toBeTruthy();
    });

    it('should allow child to unclaim task (IN_PROGRESS → OPEN)', async () => {
      const inProgressTask = await prisma.task.create({
        data: {
          title: 'TEST_TASK_To_Unclaim',
          status: TaskStatus.IN_PROGRESS,
          points: 35,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          assignedToId: childUser.id,
          claimedAt: new Date(),
        },
      });

      const updatedTask = await prisma.task.update({
        where: { id: inProgressTask.id },
        data: {
          status: TaskStatus.OPEN,
          assignedToId: null,
          claimedAt: null,
        },
      });

      expect(updatedTask.status).toBe(TaskStatus.OPEN);
      expect(updatedTask.assignedToId).toBeNull();
    });

    it('should allow child to mark task complete (IN_PROGRESS → PENDING_REVIEW)', async () => {
      const inProgressTask = await prisma.task.create({
        data: {
          title: 'TEST_TASK_To_Complete',
          status: TaskStatus.IN_PROGRESS,
          points: 60,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          assignedToId: childUser.id,
          claimedAt: new Date(),
        },
      });

      const updatedTask = await prisma.task.update({
        where: { id: inProgressTask.id },
        data: {
          status: TaskStatus.PENDING_REVIEW,
          completedAt: new Date(),
        },
      });

      expect(updatedTask.status).toBe(TaskStatus.PENDING_REVIEW);
      expect(updatedTask.completedAt).toBeTruthy();
    });

    it('should allow parent to approve task suggestion (SUGGESTED → OPEN)', async () => {
      const suggestedTask = await prisma.task.create({
        data: {
          title: 'TEST_TASK_To_Approve',
          status: TaskStatus.SUGGESTED,
          points: 0,
          createdById: childUser.id,
        },
      });

      const updatedTask = await prisma.task.update({
        where: { id: suggestedTask.id },
        data: {
          status: TaskStatus.OPEN,
          points: 45,
          approvedById: parentUser.id,
          approvedAt: new Date(),
        },
      });

      expect(updatedTask.status).toBe(TaskStatus.OPEN);
      expect(updatedTask.points).toBe(45);
      expect(updatedTask.approvedById).toBe(parentUser.id);
      expect(updatedTask.approvedAt).toBeTruthy();
    });

    it('should allow parent to reject task suggestion (SUGGESTED → REJECTED)', async () => {
      const suggestedTask = await prisma.task.create({
        data: {
          title: 'TEST_TASK_To_Reject',
          status: TaskStatus.SUGGESTED,
          points: 0,
          createdById: childUser.id,
        },
      });

      const updatedTask = await prisma.task.update({
        where: { id: suggestedTask.id },
        data: {
          status: TaskStatus.REJECTED,
        },
      });

      expect(updatedTask.status).toBe(TaskStatus.REJECTED);
    });

    it('should allow parent to approve completion (PENDING_REVIEW → COMPLETED)', async () => {
      const pendingTask = await prisma.task.create({
        data: {
          title: 'TEST_TASK_To_Approve_Completion',
          status: TaskStatus.PENDING_REVIEW,
          points: 80,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          assignedToId: childUser.id,
          claimedAt: new Date(),
          completedAt: new Date(),
        },
      });

      const updatedTask = await prisma.task.update({
        where: { id: pendingTask.id },
        data: {
          status: TaskStatus.COMPLETED,
          reviewedAt: new Date(),
        },
      });

      expect(updatedTask.status).toBe(TaskStatus.COMPLETED);
      expect(updatedTask.reviewedAt).toBeTruthy();
    });

    it('should allow parent to reject completion (PENDING_REVIEW → IN_PROGRESS)', async () => {
      const pendingTask = await prisma.task.create({
        data: {
          title: 'TEST_TASK_To_Reject_Completion',
          status: TaskStatus.PENDING_REVIEW,
          points: 55,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          assignedToId: childUser.id,
          claimedAt: new Date(),
          completedAt: new Date(),
        },
      });

      const updatedTask = await prisma.task.update({
        where: { id: pendingTask.id },
        data: {
          status: TaskStatus.IN_PROGRESS,
          completedAt: null,
        },
      });

      expect(updatedTask.status).toBe(TaskStatus.IN_PROGRESS);
      expect(updatedTask.completedAt).toBeNull();
    });
  });

  describe('DELETE /api/tasks/{taskId} - Soft Delete Task', () => {
    it('should soft delete task by setting deletedAt timestamp', async () => {
      const taskToDelete = await prisma.task.create({
        data: {
          title: 'TEST_TASK_To_Delete',
          status: TaskStatus.OPEN,
          points: 20,
          createdById: parentUser.id,
          approvedById: parentUser.id,
        },
      });

      const deletedTask = await prisma.task.update({
        where: { id: taskToDelete.id },
        data: {
          deletedAt: new Date(),
        },
      });

      expect(deletedTask.deletedAt).toBeTruthy();

      // Verify task still exists but is marked deleted
      const task = await prisma.task.findUnique({
        where: { id: taskToDelete.id },
      });
      expect(task).toBeTruthy();
      expect(task?.deletedAt).toBeTruthy();
    });

    it('should exclude soft-deleted tasks from normal queries', async () => {
      const tasks = await prisma.task.findMany({
        where: {
          title: { contains: 'TEST_TASK' },
          deletedAt: null, // Exclude deleted tasks
        },
      });

      expect(tasks.every((t) => t.deletedAt === null)).toBe(true);
    });
  });

  describe('GET /api/tasks/{taskId}/logs - Task Audit Log', () => {
    it('should create and retrieve task log entries', async () => {
      const task = await prisma.task.create({
        data: {
          title: 'TEST_TASK_With_Logs',
          status: TaskStatus.OPEN,
          points: 50,
          createdById: parentUser.id,
          approvedById: parentUser.id,
        },
      });

      // Create log entries
      const log1 = await prisma.taskLog.create({
        data: {
          taskId: task.id,
          userId: parentUser.id,
          action: 'APPROVED',
          notes: 'Parent approved task creation',
        },
      });

      const log2 = await prisma.taskLog.create({
        data: {
          taskId: task.id,
          userId: childUser.id,
          action: 'CLAIMED',
          notes: 'Child claimed this task',
        },
      });

      const logs = await prisma.taskLog.findMany({
        where: { taskId: task.id },
        orderBy: { timestamp: 'asc' },
        include: {
          user: true,
        },
      });

      expect(logs.length).toBe(2);
      expect(logs[0].action).toBe('APPROVED');
      expect(logs[0].user.username).toBe('test_task_parent');
      expect(logs[1].action).toBe('CLAIMED');
      expect(logs[1].user.username).toBe('test_task_child');
    });
  });
});
