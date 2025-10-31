import { sendEmail } from '@/lib/email';
import { signActionToken, getTokenTTL } from '@/lib/tokens';
import prisma from '@/lib/prisma';
import { User, Task, NotificationType, ActionType } from '@prisma/client';
import { addDays } from '@/lib/utils';
import {
  getTaskSuggestionEmailTemplate,
  getTaskCompletionEmailTemplate,
  getSprintStartEmailTemplate,
  getSprintEndingSoonEmailTemplate,
  getSprintWinnerEmailTemplate,
} from '@/templates/email';

/**
 * Send task suggestion notification to all parents
 */
export async function sendTaskSuggestionEmail(
  task: Task & { createdBy: User },
  parents: User[]
): Promise<void> {
  const appUrl = process.env.APP_URL || 'http://localhost:3000';

  for (const parent of parents) {
    // Generate action token
    const ttlDays = getTokenTTL('APPROVE_TASK');
    const actionToken = signActionToken(
      {
        notificationId: '', // Will be filled after notification creation
        userId: parent.id,
        action: 'APPROVE_TASK',
        taskId: task.id,
        points: task.points,
      },
      ttlDays
    );

    // Create notification record
    const notification = await prisma.notification.create({
      data: {
        recipientId: parent.id,
        type: NotificationType.TASK_SUGGESTED,
        subject: `New Task Suggested: ${task.title}`,
        body: getTaskSuggestionEmailTemplate({
          parentName: parent.username,
          childName: task.createdBy.username,
          taskTitle: task.title,
          taskDescription: task.description || '',
          suggestedPoints: task.points,
          approveUrl: `${appUrl}/api/email/approve?token=${actionToken}`,
          rejectUrl: `${appUrl}/api/email/reject?token=${actionToken}`,
          viewUrl: `${appUrl}/parent/tasks/${task.id}`,
        }),
        actionToken,
        actionType: ActionType.APPROVE_TASK,
        actionData: { taskId: task.id, points: task.points },
        expiresAt: addDays(new Date(), ttlDays),
      },
    });

    // Send email
    await sendEmail({
      to: parent.email,
      subject: notification.subject,
      html: notification.body,
    });
  }
}

/**
 * Send task completion notification to all parents
 */
export async function sendTaskCompletionEmail(
  task: Task & { assignedTo: User | null },
  parents: User[]
): Promise<void> {
  if (!task.assignedTo) return;

  const appUrl = process.env.APP_URL || 'http://localhost:3000';

  for (const parent of parents) {
    // Generate action token
    const ttlDays = getTokenTTL('APPROVE_COMPLETION');
    const actionToken = signActionToken(
      {
        notificationId: '',
        userId: parent.id,
        action: 'APPROVE_COMPLETION',
        taskId: task.id,
        points: task.points,
      },
      ttlDays
    );

    // Create notification record
    const notification = await prisma.notification.create({
      data: {
        recipientId: parent.id,
        type: NotificationType.TASK_COMPLETED,
        subject: `Task Completed: ${task.title}`,
        body: getTaskCompletionEmailTemplate({
          parentName: parent.username,
          childName: task.assignedTo.username,
          taskTitle: task.title,
          taskDescription: task.description || '',
          points: task.points,
          photoUrl: task.photoUrl,
          approveUrl: `${appUrl}/api/email/approve?token=${actionToken}`,
          rejectUrl: `${appUrl}/api/email/reject?token=${actionToken}`,
          viewUrl: `${appUrl}/parent/tasks/${task.id}`,
        }),
        actionToken,
        actionType: ActionType.APPROVE_COMPLETION,
        actionData: { taskId: task.id, points: task.points },
        expiresAt: addDays(new Date(), ttlDays),
      },
    });

    // Send email
    await sendEmail({
      to: parent.email,
      subject: notification.subject,
      html: notification.body,
    });
  }
}

/**
 * Send sprint started notification to all users
 */
export async function sendSprintStartEmail(
  sprintName: string,
  prizeTitle: string,
  endDate: Date,
  users: User[]
): Promise<void> {
  const appUrl = process.env.APP_URL || 'http://localhost:3000';

  for (const user of users) {
    const notification = await prisma.notification.create({
      data: {
        recipientId: user.id,
        type: NotificationType.SPRINT_STARTED,
        subject: `New Sprint Started: ${sprintName}`,
        body: getSprintStartEmailTemplate({
          userName: user.username,
          sprintName,
          prizeTitle,
          endDate: endDate.toLocaleDateString(),
          dashboardUrl: `${appUrl}/${user.role.toLowerCase()}`,
        }),
      },
    });

    await sendEmail({
      to: user.email,
      subject: notification.subject,
      html: notification.body,
    });
  }
}

/**
 * Send sprint ending soon notification
 */
export async function sendSprintEndingSoonEmail(
  sprintName: string,
  hoursRemaining: number,
  users: User[]
): Promise<void> {
  const appUrl = process.env.APP_URL || 'http://localhost:3000';

  for (const user of users) {
    const notification = await prisma.notification.create({
      data: {
        recipientId: user.id,
        type: NotificationType.SPRINT_ENDING_SOON,
        subject: `Sprint Ending Soon: ${sprintName}`,
        body: getSprintEndingSoonEmailTemplate({
          userName: user.username,
          sprintName,
          hoursRemaining,
          leaderboardUrl: `${appUrl}/${user.role.toLowerCase()}/leaderboard`,
        }),
      },
    });

    await sendEmail({
      to: user.email,
      subject: notification.subject,
      html: notification.body,
    });
  }
}

/**
 * Send sprint winner notification
 */
export async function sendSprintWinnerEmail(
  sprintName: string,
  winner: User,
  points: number,
  prizeTitle: string
): Promise<void> {
  const appUrl = process.env.APP_URL || 'http://localhost:3000';

  const notification = await prisma.notification.create({
    data: {
      recipientId: winner.id,
      type: NotificationType.SPRINT_WINNER,
      subject: `🎉 You Won: ${sprintName}`,
      body: getSprintWinnerEmailTemplate({
        winnerName: winner.username,
        sprintName,
        points,
        prizeTitle,
        dashboardUrl: `${appUrl}/${winner.role.toLowerCase()}`,
      }),
    },
  });

  await sendEmail({
    to: winner.email,
    subject: notification.subject,
    html: notification.body,
  });
}
