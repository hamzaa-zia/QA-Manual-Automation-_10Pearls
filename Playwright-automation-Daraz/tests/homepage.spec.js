const { test } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test('Verify Daraz homepage loads successfully', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigate();
    await homePage.verifyHomepage();

});