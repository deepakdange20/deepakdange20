import { test, expect } from '../../src/fixtures/test';

test('authenticated user can view the dashboard', async ({
  authenticatedPage,
  dashboardPage,
}) => {
  await test.step('Then the authenticated user sees the dashboard', async () => {
    await expect(authenticatedPage).toHaveURL(/\/dashboard\/index/);
    await expect(dashboardPage.heading).toBeVisible();
  });
});
