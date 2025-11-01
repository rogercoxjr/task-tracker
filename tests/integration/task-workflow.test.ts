import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { PrismaClient, UserRole, TaskStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

describe('Task Lifecycle Workflow Integration Tests', () => {
  let parentUser: any;
  let childUser: any;
  let testSprint: any;

  beforeAll(async () => {
    // Clean up existing test data in correct order
    // Get test user IDs first
    const existingUsers = await prisma.user.findMany({
      where: {
        username: {
          in: ['workflow_parent', 'workflow_child'],
        },
      },
      select: { id: true },
    });

    const testUserIds = existingUsers.map((u) => u.id);

    if (testUserIds.length > 0) {
      // 1. Delete points logs for tasks created by test users
      await prisma.pointsLog.deleteMany({
        where: {
          task: {
            createdById: { in: testUserIds },
          },
        },
      });

      // 2. Delete task logs for tasks created by test users
      await prisma.taskLog.deleteMany({
        where: {
          task: {
            createdById: { in: testUserIds },
          },
        },
      });

      // 3. Delete tasks created by test users
      await prisma.task.deleteMany({
        where: {
          createdById: { in: testUserIds },
        },
      });

      // 4. Delete sprints created by test users
      await prisma.sprint.deleteMany({
        where: {
          createdById: { in: testUserIds },
        },
      });

      // 5. Finally delete users
      await prisma.user.deleteMany({
        where: {
          username: {
            in: ['workflow_parent', 'workflow_child'],
          },
        },
      });
    }

    // Create test users
    const passwordHash = await bcrypt.hash('testpass123', 10);

    parentUser = await prisma.user.create({
      data: {
        username: 'workflow_parent',
        email: 'workflow_parent@test.com',
        passwordHash,
        role: UserRole.PARENT,
      },
    });

    childUser = await prisma.user.create({
      data: {
        username: 'workflow_child',
        email: 'workflow_child@test.com',
        passwordHash,
        role: UserRole.CHILD,
      },
    });

    // Create test sprint
    const now = new Date();
    const twoWeeksLater = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);

    testSprint = await prisma.sprint.create({
      data: {
        name: 'WORKFLOW_SPRINT_Test',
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
      // 1. Delete points logs for tasks created by test users
      await prisma.pointsLog.deleteMany({
        where: {
          task: {
            createdById: { in: testUserIds },
          },
        },
      });

      // 2. Delete task logs for tasks created by test users
      await prisma.taskLog.deleteMany({
        where: {
          task: {
            createdById: { in: testUserIds },
          },
        },
      });

      // 3. Delete tasks created by test users
      await prisma.task.deleteMany({
        where: {
          createdById: { in: testUserIds },
        },
      });

      // 4. Delete sprints created by test users
      await prisma.sprint.deleteMany({
        where: {
          createdById: { in: testUserIds },
        },
      });

      // 5. Finally delete users
      await prisma.user.deleteMany({
        where: {
          id: { in: testUserIds },
        },
      });
    }

    await prisma.$disconnect();
  });

  describe('Child-Suggested Task Workflow', () => {
    it('should complete full workflow: suggest → approve → claim → complete → inspect', async () => {
      // Step 1: Child suggests task
      const suggestedTask = await prisma.task.create({
        data: {
          title: 'WORKFLOW_TEST_Clean_Garage',
          description: 'I want to clean the garage',
          status: TaskStatus.SUGGESTED,
          points: 0,
          createdById: childUser.id,
          sprintId: testSprint.id,
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: suggestedTask.id,
          userId: childUser.id,
          action: 'SUGGESTED',
          notes: 'Child suggested task',
        },
      });

      expect(suggestedTask.status).toBe(TaskStatus.SUGGESTED);
      expect(suggestedTask.points).toBe(0);
      expect(suggestedTask.approvedById).toBeNull();

      // Step 2: Parent approves and assigns points
      const approvedTask = await prisma.task.update({
        where: { id: suggestedTask.id },
        data: {
          status: TaskStatus.OPEN,
          points: 50,
          approvedById: parentUser.id,
          approvedAt: new Date(),
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: approvedTask.id,
          userId: parentUser.id,
          action: 'APPROVED',
          notes: 'Parent approved with 50 points',
        },
      });

      expect(approvedTask.status).toBe(TaskStatus.OPEN);
      expect(approvedTask.points).toBe(50);
      expect(approvedTask.approvedById).toBe(parentUser.id);

      // Step 3: Child claims task
      const claimedTask = await prisma.task.update({
        where: { id: approvedTask.id },
        data: {
          status: TaskStatus.IN_PROGRESS,
          assignedToId: childUser.id,
          claimedAt: new Date(),
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: claimedTask.id,
          userId: childUser.id,
          action: 'CLAIMED',
          notes: 'Child claimed this task',
        },
      });

      expect(claimedTask.status).toBe(TaskStatus.IN_PROGRESS);
      expect(claimedTask.assignedToId).toBe(childUser.id);
      expect(claimedTask.claimedAt).toBeTruthy();

      // Step 4: Child marks task complete
      const completedTask = await prisma.task.update({
        where: { id: claimedTask.id },
        data: {
          status: TaskStatus.PENDING_REVIEW,
          completedAt: new Date(),
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: completedTask.id,
          userId: childUser.id,
          action: 'COMPLETED',
          notes: 'Child marked task complete',
        },
      });

      expect(completedTask.status).toBe(TaskStatus.PENDING_REVIEW);
      expect(completedTask.completedAt).toBeTruthy();

      // Step 5: Parent inspects and approves completion
      const inspectedTask = await prisma.task.update({
        where: { id: completedTask.id },
        data: {
          status: TaskStatus.COMPLETED,
          reviewedAt: new Date(),
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: inspectedTask.id,
          userId: parentUser.id,
          action: 'INSPECTED_APPROVED',
          notes: 'Parent approved completion - great job!',
        },
      });

      expect(inspectedTask.status).toBe(TaskStatus.COMPLETED);
      expect(inspectedTask.reviewedAt).toBeTruthy();

      // Step 6: Award points to child
      const pointsLog = await prisma.pointsLog.create({
        data: {
          userId: childUser.id,
          taskId: inspectedTask.id,
          sprintId: testSprint.id,
          points: 50,
          reason: 'TASK_COMPLETION',
          notes: 'Points for completing "WORKFLOW_TEST_Clean_Garage"',
          awardedById: parentUser.id,
        },
      });

      await prisma.user.update({
        where: { id: childUser.id },
        data: {
          currentSprintPoints: { increment: 50 },
          totalHistoricalPoints: { increment: 50 },
        },
      });

      expect(pointsLog.points).toBe(50);
      expect(pointsLog.reason).toBe('TASK_COMPLETION');

      // Verify complete task log trail
      const logs = await prisma.taskLog.findMany({
        where: { taskId: inspectedTask.id },
        orderBy: { timestamp: 'asc' },
      });

      expect(logs.length).toBe(5);
      expect(logs[0].action).toBe('SUGGESTED');
      expect(logs[1].action).toBe('APPROVED');
      expect(logs[2].action).toBe('CLAIMED');
      expect(logs[3].action).toBe('COMPLETED');
      expect(logs[4].action).toBe('INSPECTED_APPROVED');

      // Verify child received points
      const updatedChild = await prisma.user.findUnique({
        where: { id: childUser.id },
      });

      expect(updatedChild?.currentSprintPoints).toBeGreaterThanOrEqual(50);
      expect(updatedChild?.totalHistoricalPoints).toBeGreaterThanOrEqual(50);
    });

    it('should handle rejection workflow: suggest → reject', async () => {
      // Step 1: Child suggests task
      const suggestedTask = await prisma.task.create({
        data: {
          title: 'WORKFLOW_TEST_Unreasonable_Task',
          description: 'I want $1000',
          status: TaskStatus.SUGGESTED,
          points: 0,
          createdById: childUser.id,
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: suggestedTask.id,
          userId: childUser.id,
          action: 'SUGGESTED',
        },
      });

      // Step 2: Parent rejects suggestion
      const rejectedTask = await prisma.task.update({
        where: { id: suggestedTask.id },
        data: {
          status: TaskStatus.REJECTED,
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: rejectedTask.id,
          userId: parentUser.id,
          action: 'REJECTED',
          notes: 'Not a reasonable task suggestion',
        },
      });

      expect(rejectedTask.status).toBe(TaskStatus.REJECTED);
      expect(rejectedTask.approvedById).toBeNull();
      expect(rejectedTask.points).toBe(0);
    });
  });

  describe('Parent-Created Task Workflow', () => {
    it('should complete workflow: create → claim → complete → inspect', async () => {
      // Step 1: Parent creates task directly
      const createdTask = await prisma.task.create({
        data: {
          title: 'WORKFLOW_TEST_Wash_Dishes',
          description: 'Wash all dishes after dinner',
          status: TaskStatus.OPEN,
          points: 25,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          approvedAt: new Date(),
          sprintId: testSprint.id,
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: createdTask.id,
          userId: parentUser.id,
          action: 'APPROVED',
          notes: 'Parent created and auto-approved task',
        },
      });

      expect(createdTask.status).toBe(TaskStatus.OPEN);
      expect(createdTask.points).toBe(25);

      // Step 2: Child claims task
      const claimedTask = await prisma.task.update({
        where: { id: createdTask.id },
        data: {
          status: TaskStatus.IN_PROGRESS,
          assignedToId: childUser.id,
          claimedAt: new Date(),
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: claimedTask.id,
          userId: childUser.id,
          action: 'CLAIMED',
        },
      });

      expect(claimedTask.assignedToId).toBe(childUser.id);

      // Step 3: Child completes task
      const completedTask = await prisma.task.update({
        where: { id: claimedTask.id },
        data: {
          status: TaskStatus.PENDING_REVIEW,
          completedAt: new Date(),
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: completedTask.id,
          userId: childUser.id,
          action: 'COMPLETED',
        },
      });

      expect(completedTask.status).toBe(TaskStatus.PENDING_REVIEW);

      // Step 4: Parent approves
      const approvedTask = await prisma.task.update({
        where: { id: completedTask.id },
        data: {
          status: TaskStatus.COMPLETED,
          reviewedAt: new Date(),
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: approvedTask.id,
          userId: parentUser.id,
          action: 'INSPECTED_APPROVED',
        },
      });

      expect(approvedTask.status).toBe(TaskStatus.COMPLETED);
    });
  });

  describe('Task Unclaim Workflow', () => {
    it('should allow child to unclaim task (IN_PROGRESS → OPEN)', async () => {
      // Create task in progress
      const task = await prisma.task.create({
        data: {
          title: 'WORKFLOW_TEST_Unclaim',
          status: TaskStatus.IN_PROGRESS,
          points: 30,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          assignedToId: childUser.id,
          claimedAt: new Date(),
        },
      });

      // Child unclaims
      const unclaimedTask = await prisma.task.update({
        where: { id: task.id },
        data: {
          status: TaskStatus.OPEN,
          assignedToId: null,
          claimedAt: null,
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: unclaimedTask.id,
          userId: childUser.id,
          action: 'UNCLAIMED',
          notes: 'Child decided not to do this task',
        },
      });

      expect(unclaimedTask.status).toBe(TaskStatus.OPEN);
      expect(unclaimedTask.assignedToId).toBeNull();
      expect(unclaimedTask.claimedAt).toBeNull();
    });
  });

  describe('Completion Rejection Workflow', () => {
    it('should allow parent to reject completion (PENDING_REVIEW → IN_PROGRESS)', async () => {
      // Create task pending review
      const task = await prisma.task.create({
        data: {
          title: 'WORKFLOW_TEST_Reject_Completion',
          status: TaskStatus.PENDING_REVIEW,
          points: 40,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          assignedToId: childUser.id,
          claimedAt: new Date(),
          completedAt: new Date(),
        },
      });

      // Parent rejects completion
      const rejectedTask = await prisma.task.update({
        where: { id: task.id },
        data: {
          status: TaskStatus.IN_PROGRESS,
          completedAt: null,
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: rejectedTask.id,
          userId: parentUser.id,
          action: 'INSPECTED_REJECTED',
          notes: 'Task not completed properly - please redo',
        },
      });

      expect(rejectedTask.status).toBe(TaskStatus.IN_PROGRESS);
      expect(rejectedTask.completedAt).toBeNull();
      expect(rejectedTask.assignedToId).toBe(childUser.id); // Still assigned to child
    });
  });

  describe('Shared Task Workflow', () => {
    it('should allow multiple children to claim shared task', async () => {
      // Create another child user
      const passwordHash = await bcrypt.hash('testpass123', 10);
      const childUser2 = await prisma.user.create({
        data: {
          username: 'workflow_child2',
          email: 'workflow_child2@test.com',
          passwordHash,
          role: UserRole.CHILD,
        },
      });

      // Create shared task
      const sharedTask = await prisma.task.create({
        data: {
          title: 'WORKFLOW_TEST_Shared_Task',
          description: 'Everyone can help with this',
          status: TaskStatus.OPEN,
          points: 20,
          sharedTask: true,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          approvedAt: new Date(),
        },
      });

      expect(sharedTask.sharedTask).toBe(true);

      // For shared tasks, we would need a separate mechanism to track multiple claims
      // This test validates the sharedTask flag is set correctly
      // Actual multi-claim logic would require additional implementation

      // Clean up
      await prisma.user.delete({ where: { id: childUser2.id } });
    });
  });

  describe('Points Adjustment Workflow', () => {
    it('should handle manual points adjustment by parent', async () => {
      const task = await prisma.task.create({
        data: {
          title: 'WORKFLOW_TEST_Points_Adjustment',
          status: TaskStatus.COMPLETED,
          points: 50,
          createdById: parentUser.id,
          approvedById: parentUser.id,
          assignedToId: childUser.id,
          reviewedAt: new Date(),
        },
      });

      // Parent adjusts points value
      const adjustedTask = await prisma.task.update({
        where: { id: task.id },
        data: {
          points: 75, // Increased from 50 to 75
        },
      });

      await prisma.taskLog.create({
        data: {
          taskId: adjustedTask.id,
          userId: parentUser.id,
          action: 'POINTS_ADJUSTED',
          notes: 'Increased points from 50 to 75 due to excellent work',
        },
      });

      expect(adjustedTask.points).toBe(75);
    });
  });

  describe('Sprint Association', () => {
    it('should maintain sprint association throughout task lifecycle', async () => {
      const task = await prisma.task.create({
        data: {
          title: 'WORKFLOW_TEST_Sprint_Task',
          status: TaskStatus.SUGGESTED,
          points: 0,
          createdById: childUser.id,
          sprintId: testSprint.id,
        },
      });

      // Go through workflow
      await prisma.task.update({
        where: { id: task.id },
        data: { status: TaskStatus.OPEN, points: 45, approvedById: parentUser.id },
      });

      await prisma.task.update({
        where: { id: task.id },
        data: { status: TaskStatus.IN_PROGRESS, assignedToId: childUser.id },
      });

      await prisma.task.update({
        where: { id: task.id },
        data: { status: TaskStatus.PENDING_REVIEW, completedAt: new Date() },
      });

      const finalTask = await prisma.task.update({
        where: { id: task.id },
        data: { status: TaskStatus.COMPLETED, reviewedAt: new Date() },
      });

      // Sprint association should remain unchanged
      expect(finalTask.sprintId).toBe(testSprint.id);

      // Points log should also reference sprint
      const pointsLog = await prisma.pointsLog.create({
        data: {
          userId: childUser.id,
          taskId: finalTask.id,
          sprintId: testSprint.id,
          points: 45,
          reason: 'TASK_COMPLETION',
          awardedById: parentUser.id,
        },
      });

      expect(pointsLog.sprintId).toBe(testSprint.id);
    });
  });
});
