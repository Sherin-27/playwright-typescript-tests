import { test, expect } from '@playwright/test';
import { SauceLoginPage } from '../pages/SauceLoginPage';

test('valid user reaches the products page', async ({ page }) => {
  const loginPage = new SauceLoginPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
});