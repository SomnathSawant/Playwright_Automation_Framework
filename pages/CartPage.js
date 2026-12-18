
class CartPage {

    constructor(page) {
        this.page = page;

        this.cartLink = page.getByRole('link', { name: 'Cart' });
        this.cartTable = page.locator('#cart_info_table');
        this.cartRows = page.locator('#cart_info tbody tr');
        this.proceedToCheckout = page.getByText('Proceed To Checkout');
        this.removeProduct = page.locator('.cart_quantity_delete');
        this.cartEmptyMessage = page.locator('#empty_cart');
        this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
    }

    async navigateToCart() {
        await this.cartLink.click();
    }

    async viewCart() {
        await this.viewCartLink.click();
    }

    async proceedToCheckoutPage() {
        await this.proceedToCheckout.click();
    }

    async removeFirstProduct() {
        await this.removeProduct.first().click();
    }
}

module.exports = CartPage;
