import { BasePage } from "./base-page";

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.container = page.locator('#page[role="main"]');
    this.emailInput = this.container.locator('input[name="login"]');
    this.passwordInput = this.container.locator('input[name="password"]');
    this.submitButton = this.container.getByRole("button", { name: "Увійти" });
    this.passwordError = this.container.locator(
      '.wa-error-msg[data-name="password"]',
    );
    this.authError = this.container.locator('.wa-error-msg[data-name="auth"]');
  }

  async open() {
    await super.open("/login");
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async verifyPasswordRequiredError() {
    await this.verifyText(this.passwordError, "Пароль обов`язковий");
  }

  async verifyInvalidCredentialsError() {
    await this.verifyText(
      this.authError,
      "Неправильне імʼя користувача або пароль",
    );
  }
}
