import type { Locator, Page } from '@playwright/test';

export class DashboardPage {
  readonly heading: Locator;
  private readonly userMenu: Locator;
  private readonly logoutMenuItem: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Dashboard' });
    this.userMenu = page.locator('.oxd-userdropdown-tab');
    this.logoutMenuItem = page.getByRole('menuitem', { name: 'Logout' });
  }

  async logout(): Promise<void> {
    await this.userMenu.click();
    await this.logoutMenuItem.click();
  }
}
