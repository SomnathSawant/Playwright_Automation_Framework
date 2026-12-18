
class ProductsPage {

    constructor(page) {
        this.page = page;

        this.productsLink = page.getByRole('link', { name: 'Products' });
        this.searchInput = page.locator('#search_product');
        this.searchButton = page.locator('#submit_search');
        this.productsList = page.locator('.features_items');
        this.productInformation = page.locator('.product-information');
        this.firstProduct = page.locator('.features_items .product-image-wrapper').first();
        this.viewProductLink = page.locator('a[href="/product_details/1"]').first();
    }

    async navigateToProducts() {
        await this.productsLink.waitFor({ state: 'visible' });
        await this.productsLink.click();

        await this.productsList.waitFor({
            state: 'visible',
            timeout: 30000
        });
    }

    async searchProduct(productName) {
        await this.searchInput.waitFor({ state: 'visible' });
        await this.searchInput.fill(productName);
        await this.searchButton.click();

        await this.productsList.waitFor({
            state: 'visible',
            timeout: 30000
        });
    }

    async openFirstProduct() {
        await this.viewProductLink.waitFor({ state: 'visible' });
        await this.viewProductLink.click();

        await this.productInformation.waitFor({
            state: 'visible',
            timeout: 30000
        });
    }

    async addProductToCart(productNumber = 1) {
        const addButton = this.page.locator(
            `.productinfo a[data-product-id="${productNumber}"]`
        );

        await this.productsList.waitFor({
            state: 'visible',
            timeout: 30000
        });

        await addButton.waitFor({
            state: 'visible',
            timeout: 30000
        });

        await addButton.click();
    }
}

module.exports = ProductsPage;
