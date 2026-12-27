import { test, expect } from '@playwright/test';
test.describe('The Internet App Login', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/login')

    });
    test('valid user is able to login successfully', async ({ page }) => {
        await page.getByLabel('Username').fill('tomsmith');
        await page.getByLabel('Password').fill('SuperSecretPassword!');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page).toHaveURL(/secure/);
        await expect(page.getByText('You logged into a secure area!')).toBeVisible();
    });

    test('Invalid credentials shows an error message', async ({ page }) => {
        await page.getByLabel('Username').fill('tomsmith');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.getByText('Your password is invalid!')).toBeVisible();
    });
});
