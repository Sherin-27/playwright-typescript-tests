import { test, expect } from  '@playwright/test';
test('clicking the Start button displays a message' , async({page}) =>{
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
    await page.getByRole('button',{ name:'Start'}).click();
     await expect(page.getByText("Hello World!")).toBeVisible({ timeout: 10000 });
});
