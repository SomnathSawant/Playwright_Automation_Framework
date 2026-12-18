
const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Subscription Module - POM with Fixtures', () => {

    test.beforeEach(async ({ homePage }) => {

        await homePage.navigateToHomePage();

    });

    // TC_01: Verify Subscription section on Home page
    test('Verify Subscription section on Home page', async ({ subscriptionPage }) => {

        await subscriptionPage.scrollToSubscription();

        await expect(
            subscriptionPage.subscriptionHeading
        ).toBeVisible();

    });

    // TC_02: Verify subscription email field
    test('Verify subscription email field', async ({ subscriptionPage }) => {

        await subscriptionPage.scrollToSubscription();

        await expect(subscriptionPage.emailInput).toBeVisible();
        await expect(subscriptionPage.subscribeButton).toBeVisible();

    });

    // TC_03: Subscribe with a valid email
    test('Subscribe with a valid email', async ({ subscriptionPage }) => {

        await subscriptionPage.scrollToSubscription();

        await subscriptionPage.subscribe(
            `somnath.${Date.now()}@example.com`
        );

        await expect(subscriptionPage.successMessage)
            .toContainText('You have been successfully subscribed!');

    });

    // TC_04: Verify successful subscription message
    test('Verify successful subscription message', async ({ subscriptionPage }) => {

        await subscriptionPage.scrollToSubscription();

        await subscriptionPage.subscribe(
            `somnath.${Date.now()}@example.com`
        );

        await subscriptionPage.verifySuccessMessage();

        await expect(subscriptionPage.successMessage)
            .toContainText('You have been successfully subscribed!');

    });

    // TC_05: Verify Subscription section on Cart page
    test('Verify Subscription section on Cart page', async ({ page, subscriptionPage }) => {

        await page.goto('https://automationexercise.com/view_cart', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await subscriptionPage.scrollToSubscription();

        await expect(
            subscriptionPage.subscriptionHeading
        ).toBeVisible();

        await expect(subscriptionPage.emailInput).toBeVisible();

    });

});
