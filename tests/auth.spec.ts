import { test, expect } from '@playwright/test';

test.describe('Authentication and RBAC Workflow', () => {
  test('login page loads with 3 hosted demo accounts', async ({ page }) => {
    await page.goto('/login/');
    await expect(page).toHaveTitle(/shunya\.exe/i);

    // Verify presence of all three required demo accounts
    await expect(page.getByText('demo_admin')).toBeVisible();
    await expect(page.getByText('demo_auditor')).toBeVisible();
    await expect(page.getByText('demo_technician')).toBeVisible();
  });

  test('authenticate as demo_admin', async ({ page }) => {
    await page.goto('/login/');

    // Click demo_admin selector button
    await page.getByRole('button', { name: /Admin Demo Account/i }).click();

    // Verify username input autofills
    const usernameInput = page.locator('input[type="text"]');
    await expect(usernameInput).toHaveValue('demo_admin');

    // Submit form
    await page.getByRole('button', { name: /Log In as demo_admin/i }).click();

    // Verify session authenticated state
    await expect(page.getByText('Authenticated as demo_admin')).toBeVisible();
    await expect(page.getByText('SUPERUSER')).toBeVisible();
  });

  test('authenticate as demo_auditor', async ({ page }) => {
    await page.goto('/login/');

    await page.getByRole('button', { name: /Auditor Demo Account/i }).click();
    const usernameInput = page.locator('input[type="text"]');
    await expect(usernameInput).toHaveValue('demo_auditor');

    await page.getByRole('button', { name: /Log In as demo_auditor/i }).click();
    await expect(page.getByText('Authenticated as demo_auditor')).toBeVisible();
    await expect(page.getByText('AUDITOR')).toBeVisible();
  });

  test('authenticate as demo_technician', async ({ page }) => {
    await page.goto('/login/');

    await page.getByRole('button', { name: /Technician Demo Account/i }).click();
    const usernameInput = page.locator('input[type="text"]');
    await expect(usernameInput).toHaveValue('demo_technician');

    await page.getByRole('button', { name: /Log In as demo_technician/i }).click();
    await expect(page.getByText('Authenticated as demo_technician')).toBeVisible();
    await expect(page.getByText('TECHNICIAN')).toBeVisible();
  });
});
