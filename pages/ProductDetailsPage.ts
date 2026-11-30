import { Page, Locator } from '@playwright/test';

export class ProductDetailsPage {

    readonly productName: Locator;
    readonly productPrice: Locator;

    constructor(readonly page: Page) {
        this.productName = page.locator('[data-test="product-name"]');
        this.productPrice = page.locator('[data-test="unit-price"]');
    }
}