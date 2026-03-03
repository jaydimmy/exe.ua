import { BasePage } from "./base-page";

export class HomePage extends BasePage {
  constructor(page) {
    super(page);
  }

  async open() {
    await super.open("/");
  }
}
