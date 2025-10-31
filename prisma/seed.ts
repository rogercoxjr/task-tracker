import { PrismaClient, UserRole, TaskStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clean existing data (optional, for development)
  await prisma.notification.deleteMany();
  await prisma.pointsLog.deleteMany();
  await prisma.taskLog.deleteMany();
  await prisma.task.deleteMany();
  await prisma.sprint.deleteMany();
  await prisma.user.deleteMany();

  console.log('✅ Cleaned existing data');

  // Create test users
  const passwordHash = await bcrypt.hash('password123', 10);

  const parent1 = await prisma.user.create({
    data: {
      username: 'dad',
      email: 'dad@housecup.local',
      passwordHash,
      role: UserRole.PARENT,
    },
  });

  const parent2 = await prisma.user.create({
    data: {
      username: 'mom',
      email: 'mom@housecup.local',
      passwordHash,
      role: UserRole.PARENT,
    },
  });

  const child1 = await prisma.user.create({
    data: {
      username: 'alice',
      email: 'alice@housecup.local',
      passwordHash,
      role: UserRole.CHILD,
    },
  });

  const child2 = await prisma.user.create({
    data: {
      username: 'bob',
      email: 'bob@housecup.local',
      passwordHash,
      role: UserRole.CHILD,
    },
  });

  const child3 = await prisma.user.create({
    data: {
      username: 'charlie',
      email: 'charlie@housecup.local',
      passwordHash,
      role: UserRole.CHILD,
    },
  });

  console.log('✅ Created 2 parents and 3 children');

  // Create sample sprint
  const now = new Date();
  const twoWeeksLater = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);

  const sprint = await prisma.sprint.create({
    data: {
      name: 'November House Cup',
      startDate: now,
      endDate: twoWeeksLater,
      prizeTitle: '50 Robux',
      prizeDescription: 'Winner gets 50 Robux to spend on Roblox games!',
      active: true,
      createdById: parent1.id,
    },
  });

  console.log('✅ Created sample sprint');

  // Create sample tasks
  const task1 = await prisma.task.create({
    data: {
      title: 'Clean the garage',
      description: 'Sweep floor, organize tools, take out trash',
      status: TaskStatus.OPEN,
      points: 50,
      createdById: parent1.id,
      approvedById: parent1.id,
      approvedAt: now,
      sprintId: sprint.id,
    },
  });

  const task2 = await prisma.task.create({
    data: {
      title: 'Wash dishes after dinner',
      description: 'Load dishwasher, hand wash pots and pans',
      status: TaskStatus.IN_PROGRESS,
      points: 25,
      createdById: parent2.id,
      approvedById: parent2.id,
      approvedAt: now,
      assignedToId: child1.id,
      claimedAt: now,
      sprintId: sprint.id,
    },
  });

  const task3 = await prisma.task.create({
    data: {
      title: 'Take out the trash',
      description: 'Empty all trash cans and take bins to curb',
      status: TaskStatus.SUGGESTED,
      points: 15,
      createdById: child2.id,
      sprintId: sprint.id,
    },
  });

  const task4 = await prisma.task.create({
    data: {
      title: 'Vacuum living room',
      description: 'Vacuum entire living room and under furniture',
      status: TaskStatus.PENDING_REVIEW,
      points: 30,
      createdById: parent1.id,
      approvedById: parent1.id,
      approvedAt: now,
      assignedToId: child3.id,
      claimedAt: now,
      completedAt: now,
      sprintId: sprint.id,
    },
  });

  const task5 = await prisma.task.create({
    data: {
      title: 'Mow the lawn',
      description: 'Mow front and back yard, trim edges',
      status: TaskStatus.COMPLETED,
      points: 100,
      createdById: parent1.id,
      approvedById: parent1.id,
      approvedAt: now,
      assignedToId: child1.id,
      claimedAt: now,
      completedAt: now,
      reviewedAt: now,
      sprintId: sprint.id,
    },
  });

  console.log('✅ Created 5 sample tasks');

  // Create task logs for completed task
  await prisma.taskLog.create({
    data: {
      taskId: task5.id,
      userId: parent1.id,
      action: 'APPROVED',
      notes: 'Task created and auto-approved by parent',
    },
  });

  await prisma.taskLog.create({
    data: {
      taskId: task5.id,
      userId: child1.id,
      action: 'CLAIMED',
      notes: 'Alice claimed this task',
    },
  });

  await prisma.taskLog.create({
    data: {
      taskId: task5.id,
      userId: child1.id,
      action: 'COMPLETED',
      notes: 'Alice marked task complete',
    },
  });

  await prisma.taskLog.create({
    data: {
      taskId: task5.id,
      userId: parent1.id,
      action: 'INSPECTED_APPROVED',
      notes: 'Dad approved completion - great job!',
    },
  });

  console.log('✅ Created task logs');

  // Award points for completed task
  const pointsLog = await prisma.pointsLog.create({
    data: {
      userId: child1.id,
      taskId: task5.id,
      sprintId: sprint.id,
      points: 100,
      reason: 'TASK_COMPLETION',
      notes: 'Points awarded for completing "Mow the lawn"',
      awardedById: parent1.id,
    },
  });

  // Update child's points
  await prisma.user.update({
    where: { id: child1.id },
    data: {
      currentSprintPoints: 100,
      totalHistoricalPoints: 100,
    },
  });

  console.log('✅ Created points log and updated user points');

  console.log('\n🎉 Database seeded successfully!');
  console.log('\nTest users:');
  console.log('  👨 dad / password123 (PARENT)');
  console.log('  👩 mom / password123 (PARENT)');
  console.log('  👧 alice / password123 (CHILD) - 100 points');
  console.log('  👦 bob / password123 (CHILD)');
  console.log('  👦 charlie / password123 (CHILD)');
  console.log('\nSample data:');
  console.log('  📅 Sprint: "November House Cup" (active)');
  console.log('  📋 5 tasks in various states');
  console.log('  ⭐ Alice has 100 points from completing "Mow the lawn"\n');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
