const { expect } = require('@playwright/test');

class HomePage {

    constructor(page) {
        this.page = page;

        this.searchBox = page.getByRole('searchbox', {
            name: 'Search in Daraz'
        });
    }

    async navigate() {
        await this.page.goto('https://www.daraz.pk/', {
            waitUntil: 'domcontentloaded'
        });
    }

    async verifyHomepage() {
        await expect(this.page).toHaveURL(
            /^https:\/\/www\.daraz\.pk\/(?:[?#].*)?$/
        );

        await expect(this.page).toHaveTitle(/.+/);
    }

    async searchProduct(keyword) {
        await this.searchBox.fill(keyword);
        await this.searchBox.press('Enter');

        await expect(this.page).toHaveURL(
            new RegExp(`q=${keyword}`, 'i')
        );
    }
}

module.exports = { HomePage };