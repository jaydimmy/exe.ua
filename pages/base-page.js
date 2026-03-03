import { TopNav } from "../components/top-nav";
import { expect } from "@playwright/test";

export class BasePage {
  constructor(page) {
    this.page = page;
    this.nav = new TopNav(page);
  }

  async open(path = "") {
    await this.page.goto(path);
  }

  async verifyText(locator, expectedText) {
    await expect(locator).toContainText(expectedText);
  }
}
