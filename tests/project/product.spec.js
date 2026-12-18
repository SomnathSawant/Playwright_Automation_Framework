
const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Products Module - POM with Fixtures', () => {

    test.beforeEach(async ({ homePage }) => {

        await homePage.navigateToHomePage();
        await homePage.clickProducts();

    });

    // TC_01: Verify Products page navigation
    test('Verify Products page navigation', async ({ page, productsPage }) => {

        await expect(page).toHaveURL(/products/);
        await expect(productsPage.productsList).toBeVisible();

    });

    // TC_02: Verify product listing
    test('Verify product listing', async ({ productsPage }) => {

        await expect(productsPage.productsList).toBeVisible();

        await expect(
            productsPage.firstProduct
        ).toBeVisible();

    });

    // TC_03: Search for a product
    test('Search for a product', async ({ productsPage }) => {

        await productsPage.searchProduct('Blue Top');

        await expect(
            productsPage.productsList
        ).toContainText('Blue Top');

    });

    // TC_04: Verify product details
    test('Verify product details', async ({ page, productsPage }) => {

        await productsPage.openFirstProduct();

        await expect(page).toHaveURL(/product_details/);

        await expect(
            productsPage.productInformation
        ).toBeVisible();

    });

});
