import { test as setup, expect } from '@playwright/test';
import { Users } from '../test-data/users';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate as standard user', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill(Users.standard.username);
  await page.locator('[data-test="password"]').fill(Users.standard.password);
  await page.locator('[data-test="login-button"]').click();

  // Verify login was successful
  await expect(page.locator('.title')).toHaveText('Products');

  // Save the authentication state so all tests reuse it
  await page.context().storageState({ path: authFile });
});
