import { test } from "../../fixtures/base-test";

const VALID_EMAIL = process.env.USER_EMAIL;
const VALID_PASSWORD = process.env.USER_PASSWORD;
const EMPTY_PASSWORD = "";
const INVALID_PASSWORD = "*";

test.describe("Authentication", () => {
  test("[AUTH-001] Successful login", async ({ homePage, loginPage }) => {
    await homePage.open();
    await homePage.nav.clickLoginButton();
    await loginPage.login(VALID_EMAIL, VALID_PASSWORD);
    await homePage.nav.verifyUserIsLoggedIn();
  });

  test("[AUTH-002] Login fails with empty password", async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(VALID_EMAIL, EMPTY_PASSWORD);
    await loginPage.verifyPasswordRequiredError();
  });

  test("[AUTH-003] Login fails with invalid password", async ({
    loginPage,
  }) => {
    await loginPage.open();
    await loginPage.login(VALID_EMAIL, INVALID_PASSWORD);
    await loginPage.verifyInvalidCredentialsError();
  });

  test("[AUTH-004] Successful logout", async ({ loginPage, homePage }) => {
    await loginPage.open();
    await loginPage.login(VALID_EMAIL, VALID_PASSWORD);
    await homePage.nav.verifyUserIsLoggedIn();
    await homePage.nav.clickLogoutButton();
    await homePage.nav.verifyUserIsLoggedOut();
  });
});
