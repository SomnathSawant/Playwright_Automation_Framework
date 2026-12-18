
class HomePage {
    constructor(page) {
        this.page = page;

        this.contactUsLink = page.locator('a[href="/contact_us"]').first();
        this.productsLink = page.getByRole('link', { name: 'Products' });
        this.cartLink = page.getByRole('link', { name: 'Cart' });
        this.loginLink = page.getByRole('link', { name: 'Signup / Login' });
        this.logo = page.locator('.logo');
    }

    async navigateToHomePage() {
        await this.page.goto('https://automationexercise.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await this.page.waitForLoadState('domcontentloaded');
    }

    async clickContactUs() {
        await this.contactUsLink.click();
    }

    async clickProducts() {
        await this.productsLink.click();
    }

    async clickCart() {
        await this.cartLink.click();
    }

    async clickLogin() {
        await this.loginLink.click();
    }
}

module.exports = HomePage;
