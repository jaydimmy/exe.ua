import { expect } from "@playwright/test";

export class TopNav {
  constructor(page) {
    this.page = page;
    this.container = page.locator("#topnav");
    this.loginButton = this.container.getByRole("link", { name: "Вхід" });
    this.profileButton = this.container.locator('a[href*="my"]');
    this.logoutButton = this.container.locator('a[href*="logout"]');
  }

  async verifyUserIsLoggedIn() {
    await expect(this.profileButton).toBeVisible();
  }

  async clickLoginButton() {
    await this.loginButton.click();
  }

  async clickLogoutButton() {
    await this.logoutButton.click();
  }

  async verifyUserIsLoggedOut() {
    await expect(this.logoutButton).toBeHidden();
  }
}
