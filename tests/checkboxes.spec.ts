import { test, expect } from '@playwright/test';
test ('user can untick the second checkbox' , async ({ page }) =>{
await page.goto('https://the-internet.herokuapp.com/checkboxes');
const secondBox = page.getByRole('checkbox').last();

  await expect(secondBox).toBeChecked();  // starts ticked
  await secondBox.uncheck();
  await expect(secondBox).not.toBeChecked();      // now un-ticked
});