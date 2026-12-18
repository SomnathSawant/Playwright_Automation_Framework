const { test, expect } = require('../../fixtures/testFixtures');

test('Verify HomePage fixture', async ({ homePage, page }) => {

    await homePage.navigateToHomePage();

    await expect(page).toHaveURL('https://automationexercise.com/');

    await expect(homePage.logo).toBeVisible();

});