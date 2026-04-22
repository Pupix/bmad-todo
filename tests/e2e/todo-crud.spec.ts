import { test, expect } from '@playwright/test';

test.describe('Todo App E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('E2E-1: Should load the app and display header', async ({ page }) => {
    await expect(page).toHaveTitle(/Todo List/);
    await expect(page.locator('h1')).toContainText('Todo List');
  });

  test('E2E-2: Should add a new todo', async ({ page }) => {
    const input = page.getByLabel('Todo title input');
    await input.fill('Buy groceries');
    await page.getByRole('button', { name: /add todo/i }).click();
    await expect(page.getByText('Buy groceries')).toBeVisible();
    await expect(input).toHaveValue('');
  });

  test('E2E-3: Should toggle todo completion', async ({ page }) => {
    const input = page.getByLabel('Todo title input');
    await input.fill('Complete this task');
    await page.getByRole('button', { name: /add todo/i }).click();
    await expect(page.getByText('Complete this task')).toBeVisible();

    const todoRow = page.locator('li', { has: page.getByText('Complete this task') });
    const checkbox = todoRow.locator('input[type="checkbox"]');

    await checkbox.click();
    await expect(checkbox).toBeChecked();

    const title = todoRow.locator('span').first();
    await expect(title).toHaveClass(/line-through/);
  });

  test('E2E-4: Should edit a todo title', async ({ page }) => {
    const input = page.getByLabel('Todo title input');
    await input.fill('Original title');
    await page.getByRole('button', { name: /add todo/i }).click();
    await expect(page.getByText('Original title')).toBeVisible();

    const todoRow = page.locator('li', { has: page.getByText('Original title') });
    await todoRow.getByRole('button', { name: /edit todo/i }).click();

    const editInput = todoRow.getByLabel('Edit todo title');
    await editInput.clear();
    await editInput.fill('Updated title');
    await editInput.press('Enter');

    await expect(page.getByText('Updated title')).toBeVisible();
  });

  test('E2E-5: Should delete a todo', async ({ page }) => {
    const input = page.getByLabel('Todo title input');
    await input.fill('Delete me');
    await page.getByRole('button', { name: /add todo/i }).click();
    await expect(page.getByText('Delete me')).toBeVisible();

    const todoRow = page.locator('li', { has: page.getByText('Delete me') });
    await todoRow.getByRole('button', { name: /delete todo/i }).click();

    await expect(page.getByText('Delete me')).not.toBeVisible();
  });

  test('E2E-6: Should display empty state when no todos', async ({ page }) => {
    await expect(page.getByText('No todos yet')).toBeVisible();
    await expect(page.getByText('Create your first todo to get started')).toBeVisible();
  });

  test('E2E-7: Should show validation error for empty submission', async ({ page }) => {
    await page.getByRole('button', { name: /add todo/i }).click();
    await expect(page.getByRole('alert')).toContainText('Please enter a todo title');
  });
});
