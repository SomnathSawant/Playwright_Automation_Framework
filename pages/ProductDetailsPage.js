
class ProductDetailsPage {
    constructor(page) {
        this.page = page;

        this.productInformation = page.locator('.product-information');
        this.productName = page.locator('.product-information h2');
        this.productPrice = page.locator('.product-information span span');
        this.quantityInput = page.locator('#quantity');
        this.addToCartButton = page.locator('button.cart');

        this.cartModal = page.locator('.modal-content');
        this.viewCartLink = this.cartModal.getByRole('link', {
            name: 'View Cart'
        });
    }

    async navigateToProductDetails(productId = 1) {
        await this.page.goto(
            `https://automationexercise.com/product_details/${productId}`,
            {
                waitUntil: 'domcontentloaded',
                timeout: 60000
            }
        );
    }

    async verifyProductDetails() {
        await this.productInformation.waitFor({
            state: 'visible'
        });
    }

    async selectQuantity(quantity) {
        await this.quantityInput.fill(String(quantity));
    }

    async addToCart() {
        await this.addToCartButton.click();
        await this.cartModal.waitFor({
            state: 'visible'
        });
    }

    async navigateToCart() {
        await this.viewCartLink.click();
    }
}

module.exports = ProductDetailsPage;
