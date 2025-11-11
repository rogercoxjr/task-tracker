'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/hooks/useSession';
import { TaskList } from '@/components/tasks/TaskList';
import { TaskSuggestionForm } from '@/components/tasks/TaskSuggestionForm';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Toast } from '@/components/ui/Toast';
import { Task, TaskStatus, User } from '@prisma/client';

type TaskWithRelations = Task & {
  createdBy?: User;
  assignedTo?: User;
  sprint?: { name: string; prizeTitle: string } | null;
};

/**
 * Child Task Dashboard Page
 *
 * Allows children to:
 * - View available tasks
 * - Suggest new tasks
 * - Claim open tasks
 * - Mark tasks as complete
 * - View their task history
 */
export default function ChildTasksPage() {
  const router = useRouter();
  const { user, isChild, isLoading } = useSession();

  const [tasks, setTasks] = useState<TaskWithRelations[]>([]);
  const [sprints, setSprints] = useState<Array<{ id: string; name: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [showSuggestionForm, setShowSuggestionForm] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  // Redirect if not authenticated as child
  useEffect(() => {
    if (!isLoading && !isChild) {
      router.push('/login');
    }
  }, [isLoading, isChild, router]);

  // Load tasks on mount
  useEffect(() => {
    if (isChild) {
      loadTasks();
      loadActiveSprint();
    }
  }, [isChild]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/tasks');

      if (!response.ok) {
        throw new Error('Failed to load tasks');
      }

      const data = await response.json();
      setTasks(data.tasks || []);
    } catch (error) {
      console.error('Error loading tasks:', error);
      showToast('Failed to load tasks', 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadActiveSprint = async () => {
    try {
      const response = await fetch('/api/sprints/active');

      if (response.ok) {
        const sprint = await response.json();
        if (sprint) {
          setSprints([{ id: sprint.id, name: sprint.name }]);
        }
      }
    } catch (error) {
      console.error('Error loading sprint:', error);
    }
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  const handleSuggestTask = async (data: {
    title: string;
    description?: string;
    sprintId?: string;
  }) => {
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to suggest task');
      }

      const result = await response.json();
      showToast(
        result.message || 'Task suggestion submitted! Parents will be notified.',
        'success'
      );

      setShowSuggestionForm(false);
      await loadTasks(); // Refresh task list
    } catch (error: any) {
      showToast(error.message || 'Failed to submit task suggestion', 'error');
      throw error;
    }
  };

  const handleClaimTask = async (taskId: string) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'claim' }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to claim task');
      }

      const result = await response.json();
      showToast(result.message || 'Task claimed successfully!', 'success');
      await loadTasks();
    } catch (error: any) {
      showToast(error.message || 'Failed to claim task', 'error');
    }
  };

  const handleUnclaimTask = async (taskId: string) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'unclaim' }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to unclaim task');
      }

      const result = await response.json();
      showToast(result.message || 'Task unclaimed successfully!', 'success');
      await loadTasks();
    } catch (error: any) {
      showToast(error.message || 'Failed to unclaim task', 'error');
    }
  };

  const handleCompleteTask = async (taskId: string) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'complete' }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to mark task complete');
      }

      const result = await response.json();
      showToast(
        result.message || 'Task marked complete! Waiting for parent review.',
        'success'
      );
      await loadTasks();
    } catch (error: any) {
      showToast(error.message || 'Failed to mark task complete', 'error');
    }
  };

  const handleViewDetails = (taskId: string) => {
    router.push(`/child/tasks/${taskId}`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-indigo-600 border-r-transparent"></div>
          <p className="mt-2 text-sm text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isChild) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Tasks</h1>
          <p className="mt-1 text-sm text-gray-600">
            Claim tasks, complete them, and earn points!
          </p>
        </div>

        <Button
          variant="primary"
          size="lg"
          onClick={() => setShowSuggestionForm(true)}
        >
          + Suggest New Task
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="text-sm font-medium text-blue-600">Available Tasks</div>
          <div className="text-2xl font-bold text-blue-900">
            {tasks.filter((t) => t.status === TaskStatus.OPEN).length}
          </div>
        </div>

        <div className="bg-purple-50 rounded-lg p-4">
          <div className="text-sm font-medium text-purple-600">In Progress</div>
          <div className="text-2xl font-bold text-purple-900">
            {
              tasks.filter(
                (t) =>
                  t.status === TaskStatus.IN_PROGRESS && t.assignedToId === user?.id
              ).length
            }
          </div>
        </div>

        <div className="bg-orange-50 rounded-lg p-4">
          <div className="text-sm font-medium text-orange-600">
            Pending Review
          </div>
          <div className="text-2xl font-bold text-orange-900">
            {
              tasks.filter(
                (t) =>
                  t.status === TaskStatus.PENDING_REVIEW &&
                  t.assignedToId === user?.id
              ).length
            }
          </div>
        </div>
      </div>

      {/* Task List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-indigo-600 border-r-transparent"></div>
        </div>
      ) : (
        <TaskList
          tasks={tasks}
          userRole="CHILD"
          userId={user?.id || ''}
          onClaim={handleClaimTask}
          onUnclaim={handleUnclaimTask}
          onComplete={handleCompleteTask}
          onViewDetails={handleViewDetails}
          showFilters={true}
        />
      )}

      {/* Task Suggestion Modal */}
      {showSuggestionForm && (
        <Modal
          isOpen={showSuggestionForm}
          onClose={() => setShowSuggestionForm(false)}
          title="Suggest a New Task"
        >
          <TaskSuggestionForm
            userRole="CHILD"
            onSubmit={handleSuggestTask}
            onCancel={() => setShowSuggestionForm(false)}
            availableSprints={sprints}
          />
        </Modal>
      )}

      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
