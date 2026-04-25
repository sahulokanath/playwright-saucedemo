import { test, expect } from '../fixtures/base.fixture';
import { Users } from '../test-data/users';

test.describe('Login functionality', () => {
  test.use({ storageState: { cookies: [], origins: [] } }); // Clear auth for login tests

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should login successfully with valid credentials', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.login(Users.standard.username, Users.standard.password);
    await inventoryPage.expectInventoryLoaded();
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    await loginPage.login(Users.locked.username, Users.locked.password);
    await loginPage.expectErrorMessage(
      'Sorry, this user has been locked out'
    );
  });

  test('should show error for invalid password', async ({ loginPage }) => {
    await loginPage.login('standard_user', 'wrong_password');
    await loginPage.expectErrorMessage(
      'Username and password do not match'
    );
  });

  test('should show error when username is empty', async ({ loginPage }) => {
    await loginPage.login('', Users.standard.password);
    await loginPage.expectErrorMessage('Username is required');
  });

  test('should show error when password is empty', async ({ loginPage }) => {
    await loginPage.login(Users.standard.username, '');
    await loginPage.expectErrorMessage('Password is required');
  });

  test('should redirect to login page after logout', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.login(Users.standard.username, Users.standard.password);
    await inventoryPage.logout();
    await loginPage.expectLoginPageVisible();
    await expect(page).toHaveURL('/');
  });
});
