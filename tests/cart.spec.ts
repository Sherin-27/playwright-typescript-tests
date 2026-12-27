import { test, expect } from '@playwright/test';
test.describe('The Sauce Demo App Login', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/')
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button',{name:'Login'}).click();

    });
    test('Add bikelight and onsie to the cart and verify that remove button is present on product bikeight' , async ({page}) => {
        const bikeLight = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light' });
        await bikeLight.getByRole('button', { name: 'Add to cart' }).click();

        const onesie = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Onesie' });
        await onesie.getByRole('button', { name: 'Add to cart' }).click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
        await expect(bikeLight.getByRole('button', { name: 'Remove' })).toBeVisible();
    });
    test('Add bikelight and click on Remove button and verify cart badge is not visible' , async ({page}) => {
      const bikeLight = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light' });

    await bikeLight.getByRole('button', { name: 'Add to cart' }).click();  
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await bikeLight.getByRole('button', { name: 'Remove' }).click();
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
    
    });
});