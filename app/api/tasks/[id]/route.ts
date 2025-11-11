import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/custom-auth';
import { UserRole, TaskStatus } from '@prisma/client';
import * as TaskService from '@/services/task.service';
import { sendTaskCompletionEmail } from '@/services/email.service';
import { getAllParents } from '@/models/user.model';
import prisma from '@/lib/prisma';

/**
 * GET /api/tasks/[id]
 * Get task details
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession();

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized', message: 'You must be logged in' }, { status: 401 });
    }

    const task = await TaskService.getTaskById(params.id, session.user.id, session.user.role);

    return NextResponse.json(task, { status: 200 });
  } catch (error: any) {
    console.error(`GET /api/tasks/${params.id} error:`, error);

    if (error.name === 'NotFoundError') {
      return NextResponse.json(
        { error: 'NotFound', message: error.message },
        { status: 404 }
      );
    }

    if (error.name === 'ForbiddenError') {
      return NextResponse.json(
        { error: 'Forbidden', message: error.message },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { error: 'InternalServerError', message: 'Failed to retrieve task' },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/tasks/[id]
 * Update task status or details
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession();

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized', message: 'You must be logged in' }, { status: 401 });
    }

    const body = await request.json();
    const { action, points, notes } = body;

    let task;
    let message = 'Task updated successfully';

    switch (action) {
      case 'claim':
        task = await TaskService.claimTask(params.id, session.user.id);
        message = 'Task claimed successfully';
        break;

      case 'unclaim':
        task = await TaskService.unclaimTask(params.id, session.user.id);
        message = 'Task unclaimed successfully';
        break;

      case 'complete':
        task = await TaskService.completeTask(params.id, session.user.id, notes);
        message = 'Task marked as complete and submitted for review';

        // T066: Send email notification to parents when child completes task
        try {
          // Get task with assignee details
          const taskWithAssignee = await prisma.task.findUnique({
            where: { id: params.id },
            include: { assignedTo: true },
          });

          if (taskWithAssignee && taskWithAssignee.status === TaskStatus.PENDING_REVIEW) {
            // Get all parents to notify
            const parents = await getAllParents();

            if (parents.length > 0) {
              // Send notification emails asynchronously
              await sendTaskCompletionEmail(taskWithAssignee as any, parents);
            }
          }
        } catch (emailError) {
          // Log email error but don't fail the request
          console.error('Failed to send task completion email:', emailError);
        }
        break;

      case 'approve':
        if (session.user.role !== UserRole.PARENT) {
          return NextResponse.json(
            { error: 'Forbidden', message: 'Only parents can approve tasks' },
            { status: 403 }
          );
        }
        if (points === undefined || points === null) {
          return NextResponse.json(
            { error: 'ValidationError', message: 'Points are required when approving a task' },
            { status: 400 }
          );
        }
        task = await TaskService.approveTaskSuggestion(params.id, session.user.id, points, notes);
        message = 'Task suggestion approved';
        break;

      case 'reject':
        if (session.user.role !== UserRole.PARENT) {
          return NextResponse.json(
            { error: 'Forbidden', message: 'Only parents can reject tasks' },
            { status: 403 }
          );
        }
        task = await TaskService.rejectTaskSuggestion(params.id, session.user.id, notes);
        message = 'Task suggestion rejected';
        break;

      case 'approve_completion':
        if (session.user.role !== UserRole.PARENT) {
          return NextResponse.json(
            { error: 'Forbidden', message: 'Only parents can approve completions' },
            { status: 403 }
          );
        }
        task = await TaskService.approveTaskCompletion(params.id, session.user.id, notes);
        message = 'Task completion approved - points will be awarded';
        break;

      case 'reject_completion':
        if (session.user.role !== UserRole.PARENT) {
          return NextResponse.json(
            { error: 'Forbidden', message: 'Only parents can reject completions' },
            { status: 403 }
          );
        }
        task = await TaskService.rejectTaskCompletion(params.id, session.user.id, notes);
        message = 'Task completion rejected - child can retry';
        break;

      case 'update':
        const updateInput: TaskService.UpdateTaskInput = {};
        if (body.title) updateInput.title = body.title;
        if (body.description !== undefined) updateInput.description = body.description;
        if (body.points !== undefined) updateInput.points = body.points;
        if (body.photoUrl !== undefined) updateInput.photoUrl = body.photoUrl;

        task = await TaskService.updateTask(
          params.id,
          session.user.id,
          session.user.role,
          updateInput
        );
        message = 'Task updated successfully';
        break;

      default:
        return NextResponse.json(
          {
            error: 'ValidationError',
            message: `Invalid action: ${action}. Valid actions: claim, unclaim, complete, approve, reject, approve_completion, reject_completion, update`,
          },
          { status: 400 }
        );
    }

    return NextResponse.json({ task, message }, { status: 200 });
  } catch (error: any) {
    console.error(`PATCH /api/tasks/${params.id} error:`, error);

    if (error.name === 'NotFoundError') {
      return NextResponse.json(
        { error: 'NotFound', message: error.message },
        { status: 404 }
      );
    }

    if (error.name === 'ValidationError') {
      return NextResponse.json(
        {
          error: 'ValidationError',
          message: error.message,
          details: error.field ? { [error.field]: error.message } : undefined,
        },
        { status: 409 } // 409 Conflict for invalid state transitions
      );
    }

    if (error.name === 'ForbiddenError') {
      return NextResponse.json(
        { error: 'Forbidden', message: error.message },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { error: 'InternalServerError', message: 'Failed to update task' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/tasks/[id]
 * Soft delete a task (parent-only)
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession();

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized', message: 'You must be logged in' }, { status: 401 });
    }

    if (session.user.role !== UserRole.PARENT) {
      return NextResponse.json(
        { error: 'Forbidden', message: 'Only parents can delete tasks' },
        { status: 403 }
      );
    }

    await TaskService.deleteTask(params.id, session.user.id);

    return new NextResponse(null, { status: 204 });
  } catch (error: any) {
    console.error(`DELETE /api/tasks/${params.id} error:`, error);

    if (error.name === 'NotFoundError') {
      return NextResponse.json(
        { error: 'NotFound', message: error.message },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'InternalServerError', message: 'Failed to delete task' },
      { status: 500 }
    );
  }
}
