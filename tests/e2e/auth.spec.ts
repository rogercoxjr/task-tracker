import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Start at login page
    await page.goto('/login');
  });

  test('should display login page with all elements', async ({ page }) => {
    // Check logo and branding
    await expect(page.getByRole('heading', { name: 'Cox House Cup' })).toBeVisible();
    await expect(page.getByText('Gamified Family Chore Tracking')).toBeVisible();

    // Check form elements
    await expect(page.getByLabel('Username')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
    await expect(page.getByLabel('Remember me for 30 days')).toBeVisible();
  });

  test('should show validation errors for empty fields', async ({ page }) => {
    // Click sign in without entering credentials
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Should show validation errors
    await expect(page.getByText('Username is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
  });

  test('should login successfully as parent and redirect to parent dashboard', async ({
    page,
  }) => {
    // Enter parent credentials
    await page.getByLabel('Username').fill('dad');
    await page.getByLabel('Password').fill('password123');

    // Submit form
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Should redirect to parent dashboard
    await expect(page).toHaveURL(/\/parent/);

    // Should show success toast
    await expect(page.getByText('Login successful')).toBeVisible();
  });

  test('should login successfully as child and redirect to child dashboard', async ({
    page,
  }) => {
    // Enter child credentials
    await page.getByLabel('Username').fill('alice');
    await page.getByLabel('Password').fill('password123');

    // Submit form
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Should redirect to child dashboard
    await expect(page).toHaveURL(/\/child/);

    // Should show success toast
    await expect(page.getByText('Login successful')).toBeVisible();
  });

  test('should show error for invalid credentials', async ({ page }) => {
    // Enter invalid credentials
    await page.getByLabel('Username').fill('wronguser');
    await page.getByLabel('Password').fill('wrongpassword');

    // Submit form
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Should show error message
    await expect(page.getByText('Invalid username or password')).toBeVisible();

    // Should show error toast
    await expect(page.getByText('Login failed')).toBeVisible();

    // Should stay on login page
    await expect(page).toHaveURL('/login');
  });

  test('should persist session across page refreshes', async ({ page }) => {
    // Login
    await page.getByLabel('Username').fill('alice');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Wait for redirect
    await expect(page).toHaveURL(/\/child/);

    // Refresh page
    await page.reload();

    // Should still be logged in (not redirected to login)
    await expect(page).toHaveURL(/\/child/);
  });

  test('should logout successfully', async ({ page }) => {
    // Login first
    await page.getByLabel('Username').fill('dad');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Wait for redirect
    await expect(page).toHaveURL(/\/parent/);

    // Click logout button
    await page.getByRole('button', { name: 'Logout' }).click();

    // Confirm logout in modal
    await expect(page.getByRole('heading', { name: 'Confirm Logout' })).toBeVisible();
    await page.getByRole('button', { name: 'Logout', exact: true }).click();

    // Should redirect to login page
    await expect(page).toHaveURL('/login');
  });
});

test.describe('Role-Based Access Control', () => {
  test('should block children from accessing parent routes', async ({ page }) => {
    // Login as child
    await page.goto('/login');
    await page.getByLabel('Username').fill('alice');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Wait for redirect to child dashboard
    await expect(page).toHaveURL(/\/child/);

    // Try to access parent route directly
    await page.goto('/parent/tasks');

    // Should be redirected to child dashboard
    await expect(page).toHaveURL(/\/child/);
  });

  test('should block parents from accessing child routes', async ({ page }) => {
    // Login as parent
    await page.goto('/login');
    await page.getByLabel('Username').fill('dad');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Wait for redirect to parent dashboard
    await expect(page).toHaveURL(/\/parent/);

    // Try to access child route directly
    await page.goto('/child/tasks');

    // Should be redirected to parent dashboard
    await expect(page).toHaveURL(/\/parent/);
  });

  test('should redirect unauthenticated users to login', async ({ page }) => {
    // Try to access protected route without auth
    await page.goto('/parent/tasks');

    // Should redirect to login
    await expect(page).toHaveURL('/login');
  });

  test('should preserve callback URL after login', async ({ page }) => {
    // Try to access protected route
    await page.goto('/parent/sprints');

    // Should redirect to login with callback URL
    await expect(page).toHaveURL(/\/login/);

    // Login
    await page.getByLabel('Username').fill('dad');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Should redirect to originally requested URL
    await expect(page).toHaveURL(/\/parent/);
  });
});

test.describe('Session Management', () => {
  test('should maintain session with remember me checked', async ({ page }) => {
    await page.goto('/login');

    // Remember me should be checked by default
    const rememberCheckbox = page.getByLabel('Remember me for 30 days');
    await expect(rememberCheckbox).toBeChecked();

    // Login
    await page.getByLabel('Username').fill('bob');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Verify session cookie has correct maxAge
    const cookies = await page.context().cookies();
    const sessionCookie = cookies.find((c) =>
      c.name.includes('next-auth.session-token')
    );

    expect(sessionCookie).toBeTruthy();
    // Cookie should have long expiration (30 days)
    if (sessionCookie) {
      const maxAge = sessionCookie.expires
        ? (sessionCookie.expires - Date.now() / 1000)
        : 0;
      expect(maxAge).toBeGreaterThan(25 * 24 * 60 * 60); // At least 25 days
    }
  });
});
