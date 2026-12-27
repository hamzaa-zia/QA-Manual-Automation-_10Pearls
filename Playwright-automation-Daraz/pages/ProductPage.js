const { expect } = require('@playwright/test');

class ProductPage {

    constructor(page) {
        this.page = page;

        // Product title
        this.productTitle = page.locator('h1');

        // Delivery options section
        this.deliveryOptions = page.getByText('Delivery Options', {
            exact: true
        });

        // Free Shipping indicator
        this.freeShipping = page.getByText(/free shipping|free delivery/i);
    }

    // Verify product details page
    async verifyProductPage() {
        await expect(this.page).not.toHaveURL(/q=electronics/i);
        await expect(this.productTitle).toBeVisible();
    }

    // Check Free Shipping availability
    async verifyFreeShippingAvailability() {

        await expect(this.deliveryOptions).toBeVisible();

        const isFreeShippingAvailable = await this.freeShipping.first().isVisible();

        if (isFreeShippingAvailable) {
            console.log('Free Shipping is available for this product.');
        } else {
            console.log('Free Shipping is not available for this product.');
        }

        return isFreeShippingAvailable;
    }

}

module.exports = { ProductPage };