import { test, expect } from '@playwright/test';

test.describe('Child Tasks Journey - End-to-End', () => {
  test.describe('Full Task Lifecycle from Child Perspective', () => {
    test('child suggests task, parent approves, child completes, parent inspects', async ({
      page,
      context,
    }) => {
      // ===== PART 1: Child suggests a task =====
      await test.step('Child logs in', async () => {
        await page.goto('/login');
        await page.getByLabel('Username').fill('alice');
        await page.getByLabel('Password').fill('password123');
        await page.getByRole('button', { name: 'Sign In' }).click();

        // Should redirect to child dashboard
        await expect(page).toHaveURL(/\/child/);
      });

      const taskTitle = `E2E Test Task ${Date.now()}`;

      await test.step('Child navigates to task suggestion form', async () => {
        // Navigate to tasks page
        await page.goto('/child/tasks');

        // Click "Suggest New Task" button
        await page.getByRole('button', { name: /suggest.*task/i }).click();
      });

      await test.step('Child fills out and submits task suggestion', async () => {
        // Fill in task details
        await page.getByLabel('Title').fill(taskTitle);
        await page.getByLabel('Description').fill('Clean the garage and organize tools');

        // Submit the form
        await page.getByRole('button', { name: /submit|suggest/i }).click();

        // Should show success message
        await expect(
          page.getByText(/task suggestion submitted|parents will be notified/i)
        ).toBeVisible();
      });

      await test.step('Child sees suggested task in their task list', async () => {
        // Navigate back to tasks list
        await page.goto('/child/tasks');

        // Should see the task with SUGGESTED status
        await expect(page.getByText(taskTitle)).toBeVisible();
        await expect(page.getByText('SUGGESTED')).toBeVisible();
      });

      // ===== PART 2: Parent approves the task =====
      await test.step('Parent logs in (new browser context)', async () => {
        // Open new page in different context to simulate parent
        const parentPage = await context.newPage();
        await parentPage.goto('/login');
        await parentPage.getByLabel('Username').fill('dad');
        await parentPage.getByLabel('Password').fill('password123');
        await parentPage.getByRole('button', { name: 'Sign In' }).click();

        await expect(parentPage).toHaveURL(/\/parent/);

        await test.step('Parent sees pending task suggestions', async () => {
          // Navigate to task management
          await parentPage.goto('/parent/tasks');

          // Filter by SUGGESTED status
          await parentPage.getByLabel('Status').selectOption('SUGGESTED');

          // Should see the child's suggestion
          await expect(parentPage.getByText(taskTitle)).toBeVisible();
        });

        await test.step('Parent approves task with point value', async () => {
          // Click on the task to view details
          await parentPage.getByText(taskTitle).click();

          // Assign points
          await parentPage.getByLabel('Points').fill('50');

          // Click approve button
          await parentPage.getByRole('button', { name: /approve/i }).click();

          // Should show success message
          await expect(
            parentPage.getByText(/task approved|notification sent/i)
          ).toBeVisible();
        });

        await parentPage.close();
      });

      // ===== PART 3: Child claims the approved task =====
      await test.step('Child refreshes and sees approved task', async () => {
        // Refresh the page to see updates
        await page.reload();

        // Navigate to available tasks
        await page.goto('/child/tasks');

        // Filter by OPEN status (available to claim)
        await page.getByLabel('Status').selectOption('OPEN');

        // Should see the task with 50 points
        await expect(page.getByText(taskTitle)).toBeVisible();
        await expect(page.getByText('50')).toBeVisible();
      });

      await test.step('Child claims the task', async () => {
        // Find and click the task
        await page.getByText(taskTitle).click();

        // Click "Claim Task" button
        await page.getByRole('button', { name: /claim.*task/i }).click();

        // Should show success message
        await expect(page.getByText(/task claimed|you are now working/i)).toBeVisible();

        // Status should change to IN_PROGRESS
        await expect(page.getByText('IN PROGRESS')).toBeVisible();
      });

      // ===== PART 4: Child marks task complete =====
      await test.step('Child marks task as complete', async () => {
        // Find the task in "My Tasks" or "In Progress" section
        await page.goto('/child/tasks');
        await page.getByLabel('Status').selectOption('IN_PROGRESS');

        await page.getByText(taskTitle).click();

        // Click "Mark Complete" button
        await page.getByRole('button', { name: /mark.*complete|complete.*task/i }).click();

        // Should show success message
        await expect(
          page.getByText(/marked.*complete|waiting.*inspection/i)
        ).toBeVisible();

        // Status should change to PENDING_REVIEW
        await expect(page.getByText('PENDING REVIEW')).toBeVisible();
      });

      // ===== PART 5: Parent inspects and approves completion =====
      await test.step('Parent inspects and approves completion', async () => {
        const parentPage = await context.newPage();
        await parentPage.goto('/login');
        await parentPage.getByLabel('Username').fill('dad');
        await parentPage.getByLabel('Password').fill('password123');
        await parentPage.getByRole('button', { name: 'Sign In' }).click();

        // Navigate to pending reviews
        await parentPage.goto('/parent/tasks');
        await parentPage.getByLabel('Status').selectOption('PENDING_REVIEW');

        // Should see the completed task
        await expect(parentPage.getByText(taskTitle)).toBeVisible();

        // Click on task to inspect
        await parentPage.getByText(taskTitle).click();

        // Approve completion
        await parentPage.getByRole('button', { name: /approve.*completion/i }).click();

        // Should show success message
        await expect(
          parentPage.getByText(/completion approved|points awarded/i)
        ).toBeVisible();

        await parentPage.close();
      });

      // ===== PART 6: Verify child received points =====
      await test.step('Child sees points awarded and task completed', async () => {
        await page.reload();

        // Navigate to completed tasks
        await page.goto('/child/tasks');
        await page.getByLabel('Status').selectOption('COMPLETED');

        // Should see the completed task
        await expect(page.getByText(taskTitle)).toBeVisible();
        await expect(page.getByText('COMPLETED')).toBeVisible();

        // Check points display (could be in header or dashboard)
        await page.goto('/child/dashboard');

        // Should see increased points
        await expect(page.getByText(/50.*points|points.*50/i)).toBeVisible();
      });
    });
  });

  test.describe('Task Claiming and Unclaiming', () => {
    test('child can claim and unclaim tasks', async ({ page }) => {
      await test.step('Child logs in', async () => {
        await page.goto('/login');
        await page.getByLabel('Username').fill('alice');
        await page.getByLabel('Password').fill('password123');
        await page.getByRole('button', { name: 'Sign In' }).click();
      });

      await test.step('Child claims an available task', async () => {
        await page.goto('/child/tasks');
        await page.getByLabel('Status').selectOption('OPEN');

        // Claim first available task
        const firstTask = page.locator('[data-testid="task-card"]').first();
        await firstTask.click();
        await page.getByRole('button', { name: /claim/i }).click();

        await expect(page.getByText(/task claimed/i)).toBeVisible();
      });

      await test.step('Child unclaims the task', async () => {
        // Should now be on task detail page with IN_PROGRESS status
        await page.getByRole('button', { name: /unclaim|release/i }).click();

        // Confirm unclaim
        await page.getByRole('button', { name: /yes|confirm/i }).click();

        // Should show success message
        await expect(page.getByText(/task unclaimed|returned to available/i)).toBeVisible();
      });
    });
  });

  test.describe('Task Rejection Scenarios', () => {
    test('child handles task suggestion rejection', async ({ page, context }) => {
      const taskTitle = `Rejected Task ${Date.now()}`;

      await test.step('Child logs in and suggests task', async () => {
        await page.goto('/login');
        await page.getByLabel('Username').fill('alice');
        await page.getByLabel('Password').fill('password123');
        await page.getByRole('button', { name: 'Sign In' }).click();

        await page.goto('/child/tasks');
        await page.getByRole('button', { name: /suggest.*task/i }).click();

        await page.getByLabel('Title').fill(taskTitle);
        await page.getByLabel('Description').fill('Unreasonable request');
        await page.getByRole('button', { name: /submit|suggest/i }).click();
      });

      await test.step('Parent rejects the suggestion', async () => {
        const parentPage = await context.newPage();
        await parentPage.goto('/login');
        await parentPage.getByLabel('Username').fill('dad');
        await parentPage.getByLabel('Password').fill('password123');
        await parentPage.getByRole('button', { name: 'Sign In' }).click();

        await parentPage.goto('/parent/tasks');
        await parentPage.getByLabel('Status').selectOption('SUGGESTED');

        await parentPage.getByText(taskTitle).click();
        await parentPage.getByRole('button', { name: /reject/i }).click();
        await parentPage.getByLabel('Reason').fill('Not appropriate');
        await parentPage.getByRole('button', { name: /confirm.*reject/i }).click();

        await parentPage.close();
      });

      await test.step('Child sees rejected task with reason', async () => {
        await page.reload();
        await page.goto('/child/tasks');
        await page.getByLabel('Status').selectOption('REJECTED');

        await expect(page.getByText(taskTitle)).toBeVisible();
        await expect(page.getByText('REJECTED')).toBeVisible();

        // View rejection details
        await page.getByText(taskTitle).click();
        await expect(page.getByText('Not appropriate')).toBeVisible();
      });
    });

    test('child handles completion rejection and redoes task', async ({ page, context }) => {
      const taskTitle = `Redo Task ${Date.now()}`;

      // Setup: Create and assign task to child
      await test.step('Setup: Parent creates task, child claims and completes', async () => {
        // Parent creates task
        const parentPage = await context.newPage();
        await parentPage.goto('/login');
        await parentPage.getByLabel('Username').fill('dad');
        await parentPage.getByLabel('Password').fill('password123');
        await parentPage.getByRole('button', { name: 'Sign In' }).click();

        await parentPage.goto('/parent/tasks');
        await parentPage.getByRole('button', { name: /create.*task/i }).click();
        await parentPage.getByLabel('Title').fill(taskTitle);
        await parentPage.getByLabel('Description').fill('Do it properly');
        await parentPage.getByLabel('Points').fill('40');
        await parentPage.getByRole('button', { name: /create|save/i }).click();
        await parentPage.close();

        // Child claims and completes
        await page.goto('/login');
        await page.getByLabel('Username').fill('alice');
        await page.getByLabel('Password').fill('password123');
        await page.getByRole('button', { name: 'Sign In' }).click();

        await page.goto('/child/tasks');
        await page.getByLabel('Status').selectOption('OPEN');
        await page.getByText(taskTitle).click();
        await page.getByRole('button', { name: /claim/i }).click();
        await page.getByRole('button', { name: /mark.*complete/i }).click();
      });

      await test.step('Parent rejects completion', async () => {
        const parentPage = await context.newPage();
        await parentPage.goto('/login');
        await parentPage.getByLabel('Username').fill('dad');
        await parentPage.getByLabel('Password').fill('password123');
        await parentPage.getByRole('button', { name: 'Sign In' }).click();

        await parentPage.goto('/parent/tasks');
        await parentPage.getByLabel('Status').selectOption('PENDING_REVIEW');
        await parentPage.getByText(taskTitle).click();

        await parentPage.getByRole('button', { name: /reject.*completion/i }).click();
        await parentPage.getByLabel('Reason').fill('Not done properly - please redo');
        await parentPage.getByRole('button', { name: /confirm.*reject/i }).click();

        await parentPage.close();
      });

      await test.step('Child sees rejection and can redo task', async () => {
        await page.reload();
        await page.goto('/child/tasks');
        await page.getByLabel('Status').selectOption('IN_PROGRESS');

        // Task should be back in IN_PROGRESS state
        await expect(page.getByText(taskTitle)).toBeVisible();
        await expect(page.getByText('IN PROGRESS')).toBeVisible();

        // Can complete again
        await page.getByText(taskTitle).click();
        await expect(
          page.getByRole('button', { name: /mark.*complete/i })
        ).toBeEnabled();
      });
    });
  });

  test.describe('Task Filtering and Search', () => {
    test('child can filter tasks by status', async ({ page }) => {
      await page.goto('/login');
      await page.getByLabel('Username').fill('alice');
      await page.getByLabel('Password').fill('password123');
      await page.getByRole('button', { name: 'Sign In' }).click();

      await page.goto('/child/tasks');

      // Test different status filters
      const statuses = ['OPEN', 'IN_PROGRESS', 'PENDING_REVIEW', 'COMPLETED'];

      for (const status of statuses) {
        await page.getByLabel('Status').selectOption(status);

        // All visible tasks should have the selected status
        const statusBadges = page.locator('[data-testid="task-status"]');
        const count = await statusBadges.count();

        if (count > 0) {
          for (let i = 0; i < count; i++) {
            await expect(statusBadges.nth(i)).toContainText(status);
          }
        }
      }
    });

    test('child can search tasks by title', async ({ page }) => {
      await page.goto('/login');
      await page.getByLabel('Username').fill('alice');
      await page.getByLabel('Password').fill('password123');
      await page.getByRole('button', { name: 'Sign In' }).click();

      await page.goto('/child/tasks');

      // Type in search box
      await page.getByPlaceholder(/search.*tasks/i).fill('garage');

      // Should only show tasks matching "garage"
      const taskTitles = page.locator('[data-testid="task-title"]');
      const count = await taskTitles.count();

      if (count > 0) {
        for (let i = 0; i < count; i++) {
          const text = await taskTitles.nth(i).textContent();
          expect(text?.toLowerCase()).toContain('garage');
        }
      }
    });
  });

  test.describe('Task Points Display', () => {
    test('child sees correct point values on tasks', async ({ page }) => {
      await page.goto('/login');
      await page.getByLabel('Username').fill('alice');
      await page.getByLabel('Password').fill('password123');
      await page.getByRole('button', { name: 'Sign In' }).click();

      await page.goto('/child/tasks');
      await page.getByLabel('Status').selectOption('OPEN');

      // Check that tasks show point values
      const taskCards = page.locator('[data-testid="task-card"]');
      const count = await taskCards.count();

      if (count > 0) {
        const firstTask = taskCards.first();
        await expect(firstTask.locator('[data-testid="task-points"]')).toBeVisible();

        // Points should be a positive number
        const pointsText = await firstTask.locator('[data-testid="task-points"]').textContent();
        const points = parseInt(pointsText || '0');
        expect(points).toBeGreaterThan(0);
      }
    });
  });
});
