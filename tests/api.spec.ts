import { test, expect } from '@playwright/test';

test('API link opens the Playwright Library page', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // find the link by role and name, then click it
  await page.getByRole('link', { name: 'API' }).click();

  // the address should now contain "api"
  await expect(page).toHaveURL(/api/);
});