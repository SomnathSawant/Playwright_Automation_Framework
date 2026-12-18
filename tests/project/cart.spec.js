
const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Shopping Cart Module - POM with Fixtures', () => {

    test.beforeEach(async ({ homePage, page, productsPage }) => {

        await homePage.navigateToHomePage();

        await page.goto('https://automationexercise.com/products', {
            waitUntil: 'domcontentloaded'
        });

        await productsPage.productsList.waitFor({
            state: 'visible',
            timeout: 60000
        });

    });

    // TC_01: Verify Cart page navigation
    test('Verify Cart page navigation', async ({ page, homePage, cartPage }) => {

        await homePage.clickCart();

        await expect(page).toHaveURL(/view_cart/);

        await expect(page.getByText('Cart is empty!')).toBeVisible();
    });

    // TC_02: Verify added product in Cart
    test('Verify added product in Cart', async ({ page, productsPage, cartPage }) => {

        await productsPage.addProductToCart(1);

        await expect(page.locator('.modal-content')).toBeVisible();

        await cartPage.viewCart();

        await expect(page).toHaveURL(/view_cart/);

        await expect(cartPage.cartRows).toHaveCount(1);

    });

    // TC_03: Verify Cart product details
    test('Verify Cart product details', async ({ page, productsPage, cartPage }) => {

        await productsPage.addProductToCart(1);

        await expect(page.locator('.modal-content')).toBeVisible();

        await cartPage.viewCart();

        await expect(cartPage.cartRows.first()).toContainText('Blue Top');

        await expect(page.locator('.cart_price')).toBeVisible();

        await expect(page.locator('.cart_quantity')).toBeVisible();

        await expect(page.locator('.cart_total')).toBeVisible();

    });

    // TC_04: Verify Remove Product from Cart
    test('Verify Remove Product from Cart', async ({ page, productsPage, cartPage }) => {

        await productsPage.addProductToCart(1);

        await expect(page.locator('.modal-content')).toBeVisible();

        await cartPage.viewCart();

        await expect(cartPage.cartRows).toHaveCount(1);

        await cartPage.removeFirstProduct();

        await expect(cartPage.cartEmptyMessage).toBeVisible();

    });

});
