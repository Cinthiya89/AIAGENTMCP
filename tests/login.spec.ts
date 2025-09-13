import { test, expect } from '@playwright/test';

const users = [
  'standard_user',
  'locked_out_user',
  'problem_user',
  'performance_glitch_user',
  'error_user',
  'visual_user',
];
const password = 'secret_sauce';

for (const username of users) {
  test(`Login test for user: ${username}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill(username);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();

    if (username === 'locked_out_user') {
      await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();
    } else {
      // Success: should be redirected to /inventory.html
      await expect(page).toHaveURL(/.*inventory\.html/);
      // Optionally, check for a visible element on the inventory page
      await expect(page.getByText('Products')).toBeVisible();
      // Logout for next test
      await page.getByRole('button', { name: /Open Menu/i }).click();
      await page.getByRole('link', { name: /Logout/i }).click();
    }
  });
}
