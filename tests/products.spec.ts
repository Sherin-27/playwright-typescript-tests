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

    test('Sorting Z to A keeps 6 products and shows the T-Shirt first', async ({ page }) => {
        await page.getByRole('combobox').selectOption('Name (Z to A)');
        await expect(page.getByRole('combobox')).toHaveValue('za');
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        await expect(page.locator('.inventory_item_name').first()).toHaveText('Test.allTheThings() T-Shirt (Red)');

    });
});