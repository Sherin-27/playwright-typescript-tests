import { test, expect } from '@playwright/test';
import { InternetLoginPage } from '../pages/InternetLoginPage';

const badLogins = [
  { title: 'wrong username', username: 'wronguser', password: 'SuperSecretPassword!', message: 'Your username is invalid!' },
  {title: 'wrong password', username: 'tomsmith', password: 'wrongpassword', message: 'Your password is invalid!' },
  
  { title: 'empty fields',   username: '', password: '', message:'Your username is invalid!'},
];

for (const row of badLogins) {
  test(`login fails for ${row.title}`, async ({ page }) => {
    const loginPage = new InternetLoginPage(page);

    await loginPage.open();
    await loginPage.login(row.username, row.password);

    await expect(page.getByText(row.message)).toBeVisible();
  });
}