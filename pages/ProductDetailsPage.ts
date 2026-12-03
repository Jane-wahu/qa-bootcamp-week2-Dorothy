import { Page, Locator, expect } from '@playwright/test';

export class ProductDetailsPage {

    readonly productName: Locator;
    readonly productPrice: Locator;

    constructor(readonly page: Page) {
        this.productName = page.locator('[data-test="product-name"]');
        this.productPrice = page.locator('[data-test="unit-price"]');
    }

    // Return the product price as a number
    async getPrice(): Promise<number> {
        await expect(this.productPrice).toBeVisible();

        const priceText = await this.productPrice.innerText();
        const normalizedPrice = priceText.replace(/[$,]/g, '').trim();
        const price = Number(normalizedPrice);

        expect(normalizedPrice).not.toBe('');
        expect(Number.isFinite(price)).toBe(true);

        return price;
    }
}