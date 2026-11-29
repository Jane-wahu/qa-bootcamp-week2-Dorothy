
import { Page, Locator } from '@playwright/test';

// Creating a reusable page object
export class SearchPage {

    readonly searchInput: Locator;
    readonly productNames: Locator;

    constructor(readonly page: Page) {

        // Locators
        this.searchInput = page.getByPlaceholder('Search');
        this.productNames = page.locator('.card-title');

    }

    // search action
    async searchForProduct(productName: string) {

        // register response listener before triggering search
        const responsePromise = this.page.waitForResponse(response => {
            const url = new URL(response.url());

            return url.pathname.includes('/products/search') &&
                response.ok();
        });

        await this.searchInput.fill(productName);
        await this.searchInput.press('Enter');

        // wait for API response
        await responsePromise;
    }

    // retrieve product names
    async getProductNames(): Promise<string[]> {

        return await this.productNames.allTextContents();

    }
}
