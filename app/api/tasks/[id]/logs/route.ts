import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/custom-auth';
import * as TaskService from '@/services/task.service';

/**
 * GET /api/tasks/[id]/logs
 * Get task audit log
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

    // Verify user has access to the task
    await TaskService.getTaskById(params.id, session.user.id, session.user.role);

    // Get logs
    const logs = await TaskService.getTaskLogs(params.id);

    return NextResponse.json({ logs }, { status: 200 });
  } catch (error: any) {
    console.error(`GET /api/tasks/${params.id}/logs error:`, error);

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
      { error: 'InternalServerError', message: 'Failed to retrieve task logs' },
      { status: 500 }
    );
  }
}
