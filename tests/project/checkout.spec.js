
const { test, expect } = require('../../fixtures/testFixtures');
const paymentData = require('../../test-data/paymentData.json');

test.describe('Checkout and Payment Tests - POM with Fixtures', () => {

    test.beforeEach(async ({ page, homePage, productsPage, cartPage }) => {

        await homePage.navigateToHomePage();

        // Login using environment variables
        await homePage.clickLogin();

        await page.locator('[data-qa="login-email"]')
            .fill(process.env.TEST_EMAIL);

        await page.locator('[data-qa="login-password"]')
            .fill(process.env.TEST_PASSWORD);

        await page.locator('[data-qa="login-button"]').click();

        await expect(page.getByText('Logged in as')).toBeVisible();

        // Add product to cart
        await productsPage.navigateToProducts();
        await productsPage.addProductToCart(1);

        await expect(page.locator('.modal-content')).toBeVisible();

        await cartPage.viewCart();

        await expect(page).toHaveURL(/view_cart/);

        await cartPage.proceedToCheckoutPage();

        await expect(page).toHaveURL(/checkout/);

    });

    // TC_01: Verify checkout details
    test('TC_01 Verify checkout details', async ({ checkoutPage }) => {

        await checkoutPage.verifyCheckoutDetails();

        await expect(checkoutPage.deliveryAddress).toBeVisible();
        await expect(checkoutPage.billingAddress).toBeVisible();
        await expect(checkoutPage.cartInformation).toBeVisible();

    });

    // TC_02: Verify Place Order functionality
    test('TC_02 Verify Place Order functionality', async ({ page, checkoutPage }) => {

        await checkoutPage.placeOrder();

        await expect(page).toHaveURL(/payment/);
        await expect(checkoutPage.nameOnCard).toBeVisible();

    });

    // TC_03: Verify payment form fields
    test('TC_03 Verify payment form fields', async ({ checkoutPage }) => {

        await checkoutPage.placeOrder();

        await expect(checkoutPage.nameOnCard).toBeVisible();
        await expect(checkoutPage.cardNumber).toBeVisible();
        await expect(checkoutPage.cvc).toBeVisible();
        await expect(checkoutPage.expiryMonth).toBeVisible();
        await expect(checkoutPage.expiryYear).toBeVisible();

    });

    // TC_04: Verify successful payment
    test('TC_04 Verify successful payment', async ({ page, checkoutPage }) => {

        await checkoutPage.placeOrder();

        await checkoutPage.enterPaymentDetails(
            paymentData.validPayment.nameOnCard,
            paymentData.validPayment.cardNumber,
            paymentData.validPayment.cvc,
            paymentData.validPayment.expiryMonth,
            paymentData.validPayment.expiryYear
        );

        await checkoutPage.submitPayment();

        await expect(page).toHaveURL(/payment_done/);

        await checkoutPage.verifyOrderConfirmation();

    });

});
