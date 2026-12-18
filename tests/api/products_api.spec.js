const { test, expect } = require('@playwright/test');

test.describe('Products API Tests', () => {

    test('TC_API_01 - Verify GET Products API response', async ({ request }) => {

        const response = await request.get(
            'https://automationexercise.com/api/productsList'
        );

        // Verify HTTP status
        expect(response.status()).toBe(200);

        // Read API response
        const responseBody = await response.json();

        // Verify API response code
        expect(responseBody.responseCode).toBe(200);

        // Verify products are available
        expect(responseBody.products.length).toBeGreaterThan(0);

    });

    test('TC_API_02 - Verify products data structure', async ({ request }) => {

        const response = await request.get(
            'https://automationexercise.com/api/productsList'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.products.length).toBeGreaterThan(0);

        for (const product of responseBody.products) {
            expect(product).toHaveProperty('id');
            expect(product).toHaveProperty('name');
            expect(product).toHaveProperty('price');
            expect(product).toHaveProperty('brand');
            expect(product).toHaveProperty('category');
        }

    });

    test('TC_API_03 - Verify first product details', async ({ request }) => {

        const response = await request.get(
            'https://automationexercise.com/api/productsList'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        const firstProduct = responseBody.products[0];

        expect(firstProduct.id).toBeTruthy();
        expect(firstProduct.name).toBeTruthy();
        expect(firstProduct.price).toBeTruthy();
        expect(firstProduct.brand).toBeTruthy();

    });

    test('TC_API_04 - Verify search product API', async ({ request }) => {

        const response = await request.post(
            'https://automationexercise.com/api/searchProduct',
            {
                form: {
                    search_product: 'top'
                }
            }
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);
        expect(responseBody.products.length).toBeGreaterThan(0);

    });

    test('TC_API_05 - Verify GET all brands API', async ({ request }) => {

        const response = await request.get(
            'https://automationexercise.com/api/brandsList'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);
        expect(responseBody.brands.length).toBeGreaterThan(0);

        for (const brand of responseBody.brands) {
            expect(brand).toHaveProperty('id');
            expect(brand).toHaveProperty('brand');
            expect(brand.brand).toBeTruthy();
        }

    });

    test('TC_API_06 - Verify search API without search parameter', async ({ request }) => {

        const response = await request.post(
            'https://automationexercise.com/api/searchProduct'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(400);
        expect(responseBody.message).toContain('search_product parameter is missing');

    });


    // TC_API_06 - Search API without required parameter
    test('TC_API_06 - Verify search API without parameter', async ({ request }) => {

        const response = await request.post(
            'https://automationexercise.com/api/searchProduct'
        );

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(400);
        expect(responseBody.message).toContain('search_product parameter is missing');

    });

    // TC_API_07 - Unsupported POST method for products
    test('TC_API_07 - Verify unsupported POST method', async ({ request }) => {

        const response = await request.post(
            'https://automationexercise.com/api/productsList'
        );

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(405);
        expect(responseBody.message).toContain('not supported');

    });

    // TC_API_08 - Unsupported PUT method for brands
    test('TC_API_08 - Verify unsupported PUT method', async ({ request }) => {

        const response = await request.put(
            'https://automationexercise.com/api/brandsList'
        );

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(405);
        expect(responseBody.message).toContain('not supported');

    });

    // TC_API_09 - Verify login with valid credentials
    test('TC_API_09 - Verify login with valid credentials', async ({ request }) => {

        const response = await request.post(
            'https://automationexercise.com/api/verifyLogin',
            {
                form: {
                    email: process.env.TEST_EMAIL,
                    password: process.env.TEST_PASSWORD
                }
            }
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);
        expect(responseBody.message).toContain('User exists');

    });

    // TC_API_10 - Verify login without email
    test('TC_API_10 - Verify login without email parameter', async ({ request }) => {

        const response = await request.post(
            'https://automationexercise.com/api/verifyLogin',
            {
                form: {
                    password: process.env.TEST_PASSWORD
                }
            }
        );

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(400);
        expect(responseBody.message).toContain('email or password parameter is missing');

    });

    // TC_API_11 - Verify unsupported DELETE method
    test('TC_API_11 - Verify unsupported DELETE login method', async ({ request }) => {

        const response = await request.delete(
            'https://automationexercise.com/api/verifyLogin'
        );

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(405);
        expect(responseBody.message).toContain('not supported');

    });

    // TC_API_12 - Verify login with invalid credentials
    test('TC_API_12 - Verify login with invalid credentials', async ({ request }) => {

        const response = await request.post(
            'https://automationexercise.com/api/verifyLogin',
            {
                form: {
                    email: 'invaliduser@example.com',
                    password: 'WrongPassword123'
                }
            }
        );

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(404);
        expect(responseBody.message).toContain('User not found');

    });


});