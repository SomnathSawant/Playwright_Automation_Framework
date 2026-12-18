
const { test, expect } = require('../../fixtures/testFixtures');
const loginData = require('../../test-data/loginData.json');

test.describe('Login and Registration Module - POM with Fixtures', () => {

    test.beforeEach(async ({ homePage }) => {

        await homePage.navigateToHomePage();
        await homePage.clickLogin();

    });

    // TC_01: Verify Login page navigation
    test('TC_01 Verify Login page navigation', async ({ page, loginPage }) => {

        await expect(page).toHaveURL(/login/);
        await expect(loginPage.loginEmail).toBeVisible();
        await expect(loginPage.loginPassword).toBeVisible();

    });

    // TC_02: Login with valid credentials
    test('TC_02 Login with valid credentials', async ({ loginPage }) => {

        await loginPage.login(
            process.env.TEST_EMAIL,
            process.env.TEST_PASSWORD
        );

        await loginPage.verifyLoggedInUser();
        await expect(loginPage.loggedInUser).toBeVisible();

    });

    // TC_03: Login with invalid credentials
    test('TC_03 Login with invalid credentials', async ({ loginPage }) => {

        await loginPage.login(
            loginData.invalidLogin.email,
            loginData.invalidLogin.password
        );

        await expect(loginPage.loginError).toBeVisible();

    });

    // TC_04: Verify Logout functionality
    test('TC_04 Verify Logout functionality', async ({ loginPage }) => {

        await loginPage.login(
            process.env.TEST_EMAIL,
            process.env.TEST_PASSWORD
        );

        await loginPage.verifyLoggedInUser();
        await loginPage.logout();

        await expect(loginPage.loginEmail).toBeVisible();
        await expect(loginPage.loginPassword).toBeVisible();

    });

});
