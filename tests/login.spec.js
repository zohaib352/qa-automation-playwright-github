import { test, expect } from '@playwright/test';

test('Valid Login', async ({ page }) => {
  await page.goto('https://example.com/login');

  await page.fill('#username', 'admin');
  await page.fill('#password', 'password');

  await page.click('#login');

  await expect(page).toHaveURL(/dashboard/);
});