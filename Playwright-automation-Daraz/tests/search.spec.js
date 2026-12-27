const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test('Search for electronics on Daraz', async ({ page }) => {

    // Create HomePage object
    const homePage = new HomePage(page);

    // Navigate to Daraz
    await homePage.navigate();

    // Search for electronics
    await homePage.searchProduct('electronics');

    // Verify search results URL
    await expect(page).toHaveURL(/q=electronics/i);

});