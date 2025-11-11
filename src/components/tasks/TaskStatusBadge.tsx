import React from 'react';
import { TaskStatus } from '@prisma/client';
import { cn } from '@/lib/utils';

export interface TaskStatusBadgeProps {
  status: TaskStatus;
  className?: string;
}

/**
 * TaskStatusBadge Component
 *
 * Displays a colored badge for task status with appropriate styling
 *
 * Status colors:
 * - SUGGESTED: Yellow (awaiting approval)
 * - OPEN: Blue (available to claim)
 * - IN_PROGRESS: Purple (being worked on)
 * - PENDING_REVIEW: Orange (awaiting inspection)
 * - COMPLETED: Green (finished)
 * - REJECTED: Red (not approved)
 */
export function TaskStatusBadge({ status, className }: TaskStatusBadgeProps) {
  const statusConfig = {
    SUGGESTED: {
      label: 'Suggested',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-800',
      icon: '💡',
    },
    OPEN: {
      label: 'Open',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-800',
      icon: '📋',
    },
    IN_PROGRESS: {
      label: 'In Progress',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-800',
      icon: '⚡',
    },
    PENDING_REVIEW: {
      label: 'Pending Review',
      bgColor: 'bg-orange-100',
      textColor: 'text-orange-800',
      icon: '👀',
    },
    COMPLETED: {
      label: 'Completed',
      bgColor: 'bg-green-100',
      textColor: 'text-green-800',
      icon: '✅',
    },
    REJECTED: {
      label: 'Rejected',
      bgColor: 'bg-red-100',
      textColor: 'text-red-800',
      icon: '❌',
    },
  };

  const config = statusConfig[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium',
        config.bgColor,
        config.textColor,
        className
      )}
      data-testid="task-status"
    >
      <span aria-hidden="true">{config.icon}</span>
      <span>{config.label}</span>
    </span>
  );
}

export default TaskStatusBadge;
