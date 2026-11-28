import type { Page, TestInfo, TestType } from '@playwright/test';

type PageFixtures = {
  page: Page;
};

export function registerHooks(test: TestType<PageFixtures, object>): void {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      await testInfo.attach('page-url-on-failure', {
        body: page.url(),
        contentType: 'text/plain',
      });
    }
  });
}
