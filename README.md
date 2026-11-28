# OrangeHRM Playwright Framework

TypeScript UI automation for the [OrangeHRM public demo](https://opensource-demo.orangehrmlive.com/web/index.php/auth/login), using the official `@playwright/test` runner. The framework uses regular Playwright test files and does not use BDD, Cucumber, Gherkin, or feature files.

## Requirements and setup

- Node.js 20 or newer
- npm

```bash
npm ci
npx playwright install
Copy-Item .env.example .env
```

Edit `.env` to configure the target site or demo account. The example account is the publicly documented OrangeHRM demo account; use the environment variables for a different account:

```dotenv
BASE_URL=https://opensource-demo.orangehrmlive.com
ORANGEHRM_USERNAME=Admin
ORANGEHRM_PASSWORD=admin123
```

Do not commit `.env` or private credentials.

## Run tests

```bash
npm test                   # Chromium, Firefox, and WebKit
npm run test:headed         # Run with visible browser windows
npm run test:ui             # Playwright UI mode
npm run test:debug          # Run in the Playwright debugger
npm run test:smoke          # Run tests marked @smoke
npm run typecheck           # TypeScript validation
npm run report              # Open the latest HTML report
npm run allure:generate     # Generate the Allure report from the latest test run
npm run allure:open         # Open the generated Allure report
```

Use `npx playwright test --project=chromium` to run a single browser project. On CI, tests retry twice and use one worker. Failed tests retain traces, screenshots, and video in `test-results/`.

The Allure reporter writes raw results to `allure-results/` during test runs. After running tests, generate the report with `npm run allure:generate`, then view it with `npm run allure:open`. A Java runtime is required by the Allure command-line report generator.

## Project structure

```text
src/
  fixtures/       # Shared fixtures and lifecycle hooks
  pages/          # Page Object Model classes
  test-data/      # Demo and test-only data
tests/
  auth/           # Login and authentication specs
playwright.config.ts
```

Add a spec under `tests/`, import `test` and `expect` from `src/fixtures/test`, and keep assertions in the spec. Put reusable page interactions in a page object under `src/pages/`, then expose it through the fixture when it should be shared. Mark smoke tests with `@smoke`.

For tests that require an authenticated OrangeHRM session, include `authenticatedPage` in the test fixture arguments. It opens the login page, signs in with `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD`, and verifies the dashboard before the test runs. After each test, the fixture logs out and verifies that the login form is visible, keeping authenticated tests independent. The page and `dashboardPage` are then ready to use:

```ts
test('authenticated user sees the dashboard', async ({
  authenticatedPage,
  dashboardPage,
}) => {
  await expect(authenticatedPage).toHaveURL(/\/dashboard\/index/);
  await expect(dashboardPage.heading).toBeVisible();
});
```

Common `beforeEach` and `afterEach` hooks are registered from `src/fixtures/hooks.ts` through the shared `test` export in `src/fixtures/test.ts`. They set a consistent viewport for every test and attach the final page URL if a test fails. All spec files should import `test` from `src/fixtures/test` for these hooks to apply. Playwright's built-in `page` fixture launches a fresh page for each test and automatically closes it afterward, so tests should not manually launch or close the browser/page. Login-form and invalid-credential tests intentionally start unauthenticated; tests using `authenticatedPage` each log in and log out independently.
