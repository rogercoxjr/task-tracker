import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { TaskStatus } from '@prisma/client';
import * as TaskService from '@/services/task.service';

/**
 * GET /api/tasks
 * List tasks with filtering
 */
export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized', message: 'You must be logged in' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);

    const filters: any = {};

    // Parse status filter
    const status = searchParams.get('status');
    if (status && Object.values(TaskStatus).includes(status as TaskStatus)) {
      filters.status = status as TaskStatus;
    }

    // Parse assignee filter (parent-only)
    const assignedToId = searchParams.get('assignedToId');
    if (assignedToId) {
      filters.assignedToId = assignedToId;
    }

    // Parse sprint filter
    const sprintId = searchParams.get('sprintId');
    if (sprintId) {
      filters.sprintId = sprintId;
    }

    // Parse pagination
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');

    filters.limit = Math.min(Math.max(1, limit), 100);
    filters.offset = Math.max(0, offset);

    // Get tasks
    const result = await TaskService.listTasks(session.user.id, session.user.role, filters);

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    console.error('GET /api/tasks error:', error);

    if (error.name === 'ForbiddenError') {
      return NextResponse.json(
        { error: 'Forbidden', message: error.message },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { error: 'InternalServerError', message: 'Failed to retrieve tasks' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/tasks
 * Create a new task
 */
export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized', message: 'You must be logged in' }, { status: 401 });
    }

    const body = await request.json();

    const input: TaskService.CreateTaskInput = {
      title: body.title,
      description: body.description,
      points: body.points,
      assignedToId: body.assignedToId,
      sprintId: body.sprintId,
      sharedTask: body.sharedTask,
      photoUrl: body.photoUrl,
    };

    const task = await TaskService.createTask(input, session.user.id, session.user.role);

    const message =
      session.user.role === 'CHILD'
        ? 'Task suggestion submitted. Parents will be notified for approval.'
        : 'Task created successfully.';

    return NextResponse.json({ task, message }, { status: 201 });
  } catch (error: any) {
    console.error('POST /api/tasks error:', error);

    if (error.name === 'ValidationError') {
      return NextResponse.json(
        {
          error: 'ValidationError',
          message: error.message,
          details: { [error.field]: error.message },
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'InternalServerError', message: 'Failed to create task' },
      { status: 500 }
    );
  }
}
