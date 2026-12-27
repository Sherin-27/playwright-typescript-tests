import { test, expect } from '@playwright/test';
test.describe('Swag Labs Products Page', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/')
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page).toHaveURL(/inventory/);
        await expect(page.getByText('Swag Labs')).toBeVisible();
    });

    test('User can sort products by  Name(Z to A) ', async ({ page }) => {
        await page.getByRole('combobox').selectOption('Name (Z to A)');
        await expect(page.getByRole('combobox')).toHaveValue('za');
    });
    test('User can sort products by Price(low to high)', async ({ page }) => {
        await page.getByRole('combobox').selectOption('Price (low to high)');
        await expect(page.getByRole('combobox')).toHaveValue('lohi');

    });
});