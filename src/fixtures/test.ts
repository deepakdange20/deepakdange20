import { test as base, expect, type Page } from '@playwright/test';
import { DashboardPage } from '../pages/dashboard.page';
import { LoginPage } from '../pages/login.page';
import { demoUser } from '../test-data/users';
import { registerHooks } from './hooks';

export type FrameworkFixtures = {
  authenticatedPage: Page;
  dashboardPage: DashboardPage;
  loginPage: LoginPage;
};

export const test = base.extend<FrameworkFixtures>({
  authenticatedPage: async ({ page, loginPage, dashboardPage }, use) => {
    await loginPage.open();
    await loginPage.login(demoUser.username, demoUser.password);
    await expect(dashboardPage.heading).toBeVisible();

    try {
      await use(page);
    } finally {
      await dashboardPage.logout();
      await expect(loginPage.usernameInput).toBeVisible();
    }
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

registerHooks(test);

export { expect };
