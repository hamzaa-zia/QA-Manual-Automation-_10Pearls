const { expect } = require('@playwright/test');

class SearchResultsPage {

    constructor(page) {
        this.page = page;

        // Brand filter
        this.brandFilter = page.getByRole('link', {
            name: 'Toynix',
            exact: true
        });

        // Price filters
        this.minPrice = page.getByRole('spinbutton', { name: 'Min' });
        this.maxPrice = page.getByRole('spinbutton', { name: 'Max' });

        // Apply price filter button
        this.applyPriceButton = page.getByRole('button').nth(2);

        // Product cards
        this.productCards = page.locator('.Bm3ON');
        // First product
        this.firstProduct = this.productCards.first();
    }

    // Select brand
    async selectBrand() {
        await this.brandFilter.click();
    }

    // Apply price filter
    async applyPriceFilter(min, max) {

        // Enter minimum price
        await this.minPrice.click();
        await this.minPrice.press('ControlOrMeta+A');
        await this.minPrice.pressSequentially(String(min));

        // Enter maximum price
        await this.maxPrice.click();
        await this.maxPrice.press('ControlOrMeta+A');
        await this.maxPrice.pressSequentially(String(max));

        // Verify entered values
        await expect(this.minPrice).toHaveValue(String(min));
        await expect(this.maxPrice).toHaveValue(String(max));

        // Apply filter
        await this.applyPriceButton.click();

        // Verify price filter was applied
        await expect(this.page).toHaveURL(
            new RegExp(`price=${min}-${max}`, 'i')
        );
    }

    // Verify products are displayed
    async verifyProductsDisplayed() {
        const productCount = await this.productCards.count();

        console.log('Total products displayed:', productCount);

        await expect(productCount).toBeGreaterThan(0);
    }

    // Open first product
    async openFirstProduct() {
    await this.firstProduct.click();
    }

}

module.exports = { SearchResultsPage };