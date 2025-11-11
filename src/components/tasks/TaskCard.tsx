'use client';

import React, { useState } from 'react';
import { Task, TaskStatus, User } from '@prisma/client';
import { TaskStatusBadge } from './TaskStatusBadge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export interface TaskCardProps {
  task: Task & {
    createdBy?: User;
    assignedTo?: User;
    sprint?: { name: string; prizeTitle: string } | null;
  };
  userRole: 'PARENT' | 'CHILD';
  userId: string;
  onClaim?: (taskId: string) => Promise<void>;
  onUnclaim?: (taskId: string) => Promise<void>;
  onComplete?: (taskId: string) => Promise<void>;
  onApprove?: (taskId: string, points?: number) => Promise<void>;
  onReject?: (taskId: string) => Promise<void>;
  onApproveCompletion?: (taskId: string) => Promise<void>;
  onRejectCompletion?: (taskId: string) => Promise<void>;
  onViewDetails?: (taskId: string) => void;
  compact?: boolean;
}

/**
 * TaskCard Component
 *
 * Displays a task with appropriate actions based on user role and task status
 *
 * Features:
 * - Role-aware action buttons
 * - Status badge
 * - Points display
 * - Sprint association
 * - Loading states for async actions
 */
export function TaskCard({
  task,
  userRole,
  userId,
  onClaim,
  onUnclaim,
  onComplete,
  onApprove,
  onReject,
  onApproveCompletion,
  onRejectCompletion,
  onViewDetails,
  compact = false,
}: TaskCardProps) {
  const [loading, setLoading] = useState(false);

  const isAssignedToUser = task.assignedToId === userId;
  const isCreatedByUser = task.createdById === userId;
  const isParent = userRole === 'PARENT';
  const isChild = userRole === 'CHILD';

  const handleAction = async (action: () => Promise<void>) => {
    setLoading(true);
    try {
      await action();
    } catch (error) {
      console.error('Action failed:', error);
    } finally {
      setLoading(false);
    }
  };

  // Determine which actions to show
  const showClaimButton =
    isChild && task.status === TaskStatus.OPEN && !isAssignedToUser;

  const showUnclaimButton =
    isChild && task.status === TaskStatus.IN_PROGRESS && isAssignedToUser;

  const showCompleteButton =
    isChild && task.status === TaskStatus.IN_PROGRESS && isAssignedToUser;

  const showApproveButton =
    isParent && task.status === TaskStatus.SUGGESTED;

  const showRejectButton =
    isParent && task.status === TaskStatus.SUGGESTED;

  const showApproveCompletionButton =
    isParent && task.status === TaskStatus.PENDING_REVIEW;

  const showRejectCompletionButton =
    isParent && task.status === TaskStatus.PENDING_REVIEW;

  return (
    <Card
      className={cn(
        'p-4 hover:shadow-md transition-shadow',
        compact && 'p-3'
      )}
      data-testid="task-card"
    >
      <div className="flex flex-col gap-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3
              className={cn(
                'font-semibold text-gray-900 truncate cursor-pointer hover:text-indigo-600',
                compact ? 'text-sm' : 'text-base'
              )}
              onClick={() => onViewDetails?.(task.id)}
              data-testid="task-title"
            >
              {task.title}
            </h3>
            {task.description && !compact && (
              <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                {task.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <TaskStatusBadge status={task.status} />
            {task.points > 0 && (
              <span
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
                data-testid="task-points"
              >
                {task.points} pts
              </span>
            )}
          </div>
        </div>

        {/* Metadata */}
        {!compact && (
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
            {task.createdBy && (
              <span className="flex items-center gap-1">
                <span className="font-medium">Created by:</span>
                {task.createdBy.username}
              </span>
            )}

            {task.assignedTo && (
              <span className="flex items-center gap-1">
                <span className="font-medium">Assigned to:</span>
                {task.assignedTo.username}
              </span>
            )}

            {task.sprint && (
              <span className="flex items-center gap-1">
                <span className="font-medium">Sprint:</span>
                {task.sprint.name}
              </span>
            )}

            {task.sharedTask && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                👥 Shared Task
              </span>
            )}
          </div>
        )}

        {/* Actions */}
        {(showClaimButton ||
          showUnclaimButton ||
          showCompleteButton ||
          showApproveButton ||
          showRejectButton ||
          showApproveCompletionButton ||
          showRejectCompletionButton) && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-200">
            {/* Child Actions */}
            {showClaimButton && (
              <Button
                size="sm"
                variant="primary"
                onClick={() =>
                  handleAction(async () => await onClaim?.(task.id))
                }
                loading={loading}
                disabled={loading}
              >
                Claim Task
              </Button>
            )}

            {showUnclaimButton && (
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  handleAction(async () => await onUnclaim?.(task.id))
                }
                loading={loading}
                disabled={loading}
              >
                Unclaim
              </Button>
            )}

            {showCompleteButton && (
              <Button
                size="sm"
                variant="primary"
                onClick={() =>
                  handleAction(async () => await onComplete?.(task.id))
                }
                loading={loading}
                disabled={loading}
              >
                Mark Complete
              </Button>
            )}

            {/* Parent Actions - Suggestions */}
            {showApproveButton && (
              <Button
                size="sm"
                variant="primary"
                onClick={() =>
                  handleAction(async () => await onApprove?.(task.id))
                }
                loading={loading}
                disabled={loading}
              >
                Approve
              </Button>
            )}

            {showRejectButton && (
              <Button
                size="sm"
                variant="danger"
                onClick={() =>
                  handleAction(async () => await onReject?.(task.id))
                }
                loading={loading}
                disabled={loading}
              >
                Reject
              </Button>
            )}

            {/* Parent Actions - Completions */}
            {showApproveCompletionButton && (
              <Button
                size="sm"
                variant="primary"
                onClick={() =>
                  handleAction(
                    async () => await onApproveCompletion?.(task.id)
                  )
                }
                loading={loading}
                disabled={loading}
              >
                Approve Completion
              </Button>
            )}

            {showRejectCompletionButton && (
              <Button
                size="sm"
                variant="danger"
                onClick={() =>
                  handleAction(
                    async () => await onRejectCompletion?.(task.id)
                  )
                }
                loading={loading}
                disabled={loading}
              >
                Needs Rework
              </Button>
            )}

            {/* View Details */}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onViewDetails?.(task.id)}
            >
              View Details
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}

export default TaskCard;
