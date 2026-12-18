
const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Product Details and Add to Cart - POM with Fixtures', () => {

    test.beforeEach(async ({ homePage, productDetailsPage }) => {

        await homePage.navigateToHomePage();

        await productDetailsPage.navigateToProductDetails(1);

        await productDetailsPage.verifyProductDetails();

    });

    // TC_01: Verify product details page
    test('TC_01 Verify product details page', async ({ productDetailsPage }) => {

        await expect(productDetailsPage.productInformation).toBeVisible();
        await expect(productDetailsPage.productName).toHaveText('Blue Top');
        await expect(productDetailsPage.productPrice).toBeVisible();

    });

    // TC_02: Verify product quantity selection
    test('TC_02 Verify product quantity selection', async ({ productDetailsPage }) => {

        await productDetailsPage.selectQuantity(4);

        await expect(productDetailsPage.quantityInput).toHaveValue('4');

    });

    // TC_03: Verify Add to Cart functionality
    test('TC_03 Verify Add to Cart functionality', async ({ productDetailsPage }) => {

        await productDetailsPage.addToCart();

        await expect(productDetailsPage.cartModal).toBeVisible();

    });

    // TC_04: Verify View Cart navigation
    test('TC_04 Verify View Cart navigation', async ({ page, productDetailsPage }) => {

        await productDetailsPage.addToCart();

        await productDetailsPage.navigateToCart();

        await expect(page).toHaveURL(/view_cart/);

        await expect(page.locator('#cart_info')).toBeVisible();

    });

});
