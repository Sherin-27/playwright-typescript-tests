import { test, expect } from '@playwright/test';
import { InternetLoginPage } from '../pages/InternetLoginPage';

test('valid user reaches the secure area', { tag:'@smoke'}, async ({ page }) => {
  const loginPage = new InternetLoginPage(page);

  await loginPage.open();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  await expect(page).toHaveURL(/secure/);
});

test('invalid user not logged in with error message displayed',{ tag:'@negative'}, async ({ page }) => {
  const loginPage = new InternetLoginPage(page);

  await loginPage.open();
  await loginPage.login('tomsmith', 'SuperPassword!');

  await expect(page.getByText('Your password is invalid!')).toBeVisible();
});