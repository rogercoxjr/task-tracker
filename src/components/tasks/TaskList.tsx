'use client';

import React, { useState, useMemo } from 'react';
import { Task, TaskStatus, User } from '@prisma/client';
import { TaskCard } from './TaskCard';
import { cn } from '@/lib/utils';

export interface TaskListProps {
  tasks: Array<
    Task & {
      createdBy?: User;
      assignedTo?: User;
      sprint?: { name: string; prizeTitle: string } | null;
    }
  >;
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
  showFilters?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * TaskList Component
 *
 * Displays a list of tasks with filtering and search capabilities
 *
 * Features:
 * - Status filtering
 * - Search by title
 * - Sort by points, date, status
 * - Empty states
 * - Responsive grid layout
 */
export function TaskList({
  tasks,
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
  showFilters = true,
  compact = false,
  className,
}: TaskListProps) {
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'points' | 'date' | 'status'>('date');

  // Filter and sort tasks
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Apply status filter
    if (statusFilter !== 'ALL') {
      result = result.filter((task) => task.status === statusFilter);
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description?.toLowerCase().includes(query)
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'points':
          return b.points - a.points;
        case 'date':
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case 'status':
          return a.status.localeCompare(b.status);
        default:
          return 0;
      }
    });

    return result;
  }, [tasks, statusFilter, searchQuery, sortBy]);

  return (
    <div className={cn('space-y-4', className)}>
      {/* Filters */}
      {showFilters && (
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              data-testid="task-search"
            />
          </div>

          {/* Status Filter */}
          <div className="sm:w-48">
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as TaskStatus | 'ALL')
              }
              className="w-full h-10 px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              data-testid="status-filter"
              aria-label="Status"
            >
              <option value="ALL">All Statuses</option>
              <option value={TaskStatus.SUGGESTED}>Suggested</option>
              <option value={TaskStatus.OPEN}>Open</option>
              <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
              <option value={TaskStatus.PENDING_REVIEW}>Pending Review</option>
              <option value={TaskStatus.COMPLETED}>Completed</option>
              <option value={TaskStatus.REJECTED}>Rejected</option>
            </select>
          </div>

          {/* Sort */}
          <div className="sm:w-40">
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'points' | 'date' | 'status')
              }
              className="w-full h-10 px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              aria-label="Sort by"
            >
              <option value="date">Sort by Date</option>
              <option value="points">Sort by Points</option>
              <option value="status">Sort by Status</option>
            </select>
          </div>
        </div>
      )}

      {/* Results count */}
      {showFilters && (
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {filteredTasks.length} of {tasks.length} task
            {tasks.length !== 1 ? 's' : ''}
          </span>
          {(statusFilter !== 'ALL' || searchQuery) && (
            <button
              onClick={() => {
                setStatusFilter('ALL');
                setSearchQuery('');
              }}
              className="text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Task Grid */}
      {filteredTasks.length > 0 ? (
        <div
          className={cn(
            'grid gap-4',
            compact
              ? 'grid-cols-1'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          )}
        >
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              userRole={userRole}
              userId={userId}
              onClaim={onClaim}
              onUnclaim={onUnclaim}
              onComplete={onComplete}
              onApprove={onApprove}
              onReject={onReject}
              onApproveCompletion={onApproveCompletion}
              onRejectCompletion={onRejectCompletion}
              onViewDetails={onViewDetails}
              compact={compact}
            />
          ))}
        </div>
      ) : (
        // Empty State
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
          <div className="w-16 h-16 mb-4 rounded-full bg-gray-100 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">
            No tasks found
          </h3>
          <p className="text-sm text-gray-600 max-w-sm">
            {searchQuery || statusFilter !== 'ALL'
              ? 'Try adjusting your filters or search query'
              : userRole === 'CHILD'
              ? 'No tasks available. Check back later or suggest a new task!'
              : 'Get started by creating a new task for children to complete.'}
          </p>
        </div>
      )}
    </div>
  );
}

export default TaskList;
