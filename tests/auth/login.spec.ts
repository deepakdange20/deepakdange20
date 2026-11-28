import { test, expect } from '../../src/fixtures/test';
import { invalidUser } from '../../src/test-data/users';

test.describe('OrangeHRM login', () => {
  test('shows the login form @smoke', async ({ page, loginPage }) => {
    await test.step('Given the user opens the OrangeHRM login page', async () => {
      await loginPage.open();
    });

    await test.step('Then the login form is displayed', async () => {
      await expect(page).toHaveTitle(/OrangeHRM/);
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.loginButton).toBeEnabled();
    });
  });

  test('rejects invalid credentials', async ({ page, loginPage }) => {
    await test.step('Given the user opens the OrangeHRM login page', async () => {
      await loginPage.open();
    });

    await test.step('When the user submits invalid credentials', async () => {
      await loginPage.login(invalidUser.username, invalidUser.password);
    });

    await test.step('Then an invalid credentials message is displayed', async () => {
      await expect(page.getByText('Invalid credentials')).toBeVisible();
    });
  });

  test('logs in with the configured demo account and logs out after the test', async ({
    authenticatedPage,
    dashboardPage,
  }) => {
    await test.step('Then the authenticated user sees the dashboard', async () => {
      await expect(authenticatedPage).toHaveURL(/\/dashboard\/index/);
      await expect(dashboardPage.heading).toBeVisible();
    });
  });
});
