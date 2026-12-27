const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');
const { ProductPage } = require('../pages/ProductPage');

test('Filter products, open product details and verify shipping', async ({ page }) => {

    // Initialize page objects
    const homePage = new HomePage(page);
    const searchResultsPage = new SearchResultsPage(page);

    // Navigate to Daraz
    await homePage.navigate();

    // Search for electronics
    await homePage.searchProduct('electronics');

    // Apply brand filter
    await searchResultsPage.selectBrand();

    // Verify brand filter
    await expect(page).toHaveURL(/toynix-127307028/i);

    // Apply price filter
    await searchResultsPage.applyPriceFilter(500, 5000);

    // Validate product count
    await searchResultsPage.verifyProductsDisplayed();

    // Open first product
    await searchResultsPage.openFirstProduct();

    // Initialize ProductPage
    const productPage = new ProductPage(page);

    // Verify product details page
    await productPage.verifyProductPage();

    // Verify product details page
    // Check Free Shipping availability
    await productPage.verifyFreeShippingAvailability();

});