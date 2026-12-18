
class CheckoutPage {
    constructor(page) {
        this.page = page;

        // Checkout page
        this.deliveryAddress = page.locator('#address_delivery');
        this.billingAddress = page.locator('#address_invoice');
        this.cartInformation = page.locator('#cart_info');
        this.placeOrderButton = page.getByText('Place Order');

        // Payment form
        this.nameOnCard = page.locator('[data-qa="name-on-card"]');
        this.cardNumber = page.locator('[data-qa="card-number"]');
        this.cvc = page.locator('[data-qa="cvc"]');
        this.expiryMonth = page.locator('[data-qa="expiry-month"]');
        this.expiryYear = page.locator('[data-qa="expiry-year"]');
        this.payButton = page.locator('[data-qa="pay-button"]');

        // Order confirmation
        this.orderConfirmation = page.getByText(
            'Congratulations! Your order has been confirmed!'
        );
    }

    async verifyCheckoutDetails() {
        await this.deliveryAddress.waitFor({ state: 'visible' });
        await this.billingAddress.waitFor({ state: 'visible' });
        await this.cartInformation.waitFor({ state: 'visible' });
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }

    async enterPaymentDetails(name, card, cvc, month, year) {
        await this.nameOnCard.fill(name);
        await this.cardNumber.fill(card);
        await this.cvc.fill(cvc);
        await this.expiryMonth.fill(month);
        await this.expiryYear.fill(year);
    }

    async submitPayment() {
        await this.payButton.click();
    }

    async verifyOrderConfirmation() {
        await this.orderConfirmation.waitFor({ state: 'visible' });
    }
}

module.exports = CheckoutPage;
