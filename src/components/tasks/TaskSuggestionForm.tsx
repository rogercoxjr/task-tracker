'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export interface TaskSuggestionFormProps {
  onSubmit: (data: TaskSuggestionData) => Promise<void>;
  onCancel?: () => void;
  userRole: 'PARENT' | 'CHILD';
  availableSprints?: Array<{ id: string; name: string }>;
  className?: string;
}

export interface TaskSuggestionData {
  title: string;
  description?: string;
  points?: number;
  sprintId?: string;
  photoUrl?: string;
}

/**
 * TaskSuggestionForm Component
 *
 * Form for creating task suggestions (children) or tasks (parents)
 *
 * Features:
 * - Role-aware fields (parents can set points, children cannot)
 * - Sprint selection
 * - Input validation
 * - Loading states
 * - Error handling
 */
export function TaskSuggestionForm({
  onSubmit,
  onCancel,
  userRole,
  availableSprints = [],
  className,
}: TaskSuggestionFormProps) {
  const isParent = userRole === 'PARENT';

  const [formData, setFormData] = useState<TaskSuggestionData>({
    title: '',
    description: '',
    points: undefined,
    sprintId: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Title validation
    if (!formData.title || formData.title.trim().length === 0) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be 100 characters or less';
    }

    // Description validation
    if (formData.description && formData.description.length > 500) {
      newErrors.description = 'Description must be 500 characters or less';
    }

    // Points validation (parent only)
    if (isParent) {
      if (formData.points === undefined || formData.points === null) {
        newErrors.points = 'Points are required';
      } else if (formData.points < 0) {
        newErrors.points = 'Points must be non-negative';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      // Clean up empty fields
      const cleanedData: TaskSuggestionData = {
        title: formData.title.trim(),
        ...(formData.description && { description: formData.description.trim() }),
        ...(isParent && formData.points !== undefined && { points: formData.points }),
        ...(formData.sprintId && { sprintId: formData.sprintId }),
      };

      await onSubmit(cleanedData);

      // Reset form on success
      setFormData({
        title: '',
        description: '',
        points: undefined,
        sprintId: '',
      });
      setErrors({});
    } catch (error: any) {
      setErrors({
        submit: error.message || 'Failed to submit task',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    field: keyof TaskSuggestionData,
    value: string | number
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <Card className={cn('p-6', className)}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {isParent ? 'Create New Task' : 'Suggest a Task'}
          </h3>
          <p className="text-sm text-gray-600">
            {isParent
              ? 'Create a task for children to complete'
              : 'Suggest a task for parent approval'}
          </p>
        </div>

        {/* Title */}
        <Input
          label="Title"
          type="text"
          placeholder="e.g., Clean the garage"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          error={errors.title}
          fullWidth
          required
          maxLength={100}
          disabled={loading}
        />

        {/* Description */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="description"
            className="text-sm font-medium text-gray-700"
          >
            Description
          </label>
          <textarea
            id="description"
            placeholder="Add details about what needs to be done..."
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            className={cn(
              'flex min-h-[100px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm',
              'placeholder:text-gray-400',
              'focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent',
              'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50',
              errors.description && 'border-red-500 focus:ring-red-500'
            )}
            maxLength={500}
            disabled={loading}
          />
          {errors.description && (
            <p className="text-sm text-red-600">{errors.description}</p>
          )}
          <p className="text-xs text-gray-500">
            {formData.description?.length || 0}/500 characters
          </p>
        </div>

        {/* Points (Parent only) */}
        {isParent && (
          <Input
            label="Points"
            type="number"
            placeholder="e.g., 50"
            value={formData.points === undefined ? '' : formData.points}
            onChange={(e) =>
              handleChange('points', parseInt(e.target.value) || 0)
            }
            error={errors.points}
            fullWidth
            required
            min={0}
            disabled={loading}
          />
        )}

        {/* Sprint Selection */}
        {availableSprints.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="sprint"
              className="text-sm font-medium text-gray-700"
            >
              Sprint (Optional)
            </label>
            <select
              id="sprint"
              value={formData.sprintId}
              onChange={(e) => handleChange('sprintId', e.target.value)}
              className={cn(
                'flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm',
                'focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent',
                'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50'
              )}
              disabled={loading}
            >
              <option value="">No sprint</option>
              {availableSprints.map((sprint) => (
                <option key={sprint.id} value={sprint.id}>
                  {sprint.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Submit Error */}
        {errors.submit && (
          <div className="rounded-md bg-red-50 p-3">
            <p className="text-sm text-red-800">{errors.submit}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            disabled={loading}
          >
            {isParent ? 'Create Task' : 'Submit Suggestion'}
          </Button>

          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={loading}
            >
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}

export default TaskSuggestionForm;
