import { test, expect } from '@playwright/test';
import { SortPage } from '../pages/SortPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test('Product details page shows the clicked product name and price', async ({ page }) => {

    const sortPage = new SortPage(page);
    const detailsPage = new ProductDetailsPage(page);

    await page.goto('https://practicesoftwaretesting.com/');

    // Wait for the product list and prices to load
    await expect(sortPage.productNames.first()).toBeVisible();
    await expect(sortPage.productPrices.first()).toBeVisible();

    // Remember the first product's name and price
    const expectedName = (await sortPage.productNames.first().innerText()).trim();

    const priceText = await sortPage.productPrices.first().innerText();
    const normalizedPrice = priceText.replace(/[$,]/g, '').trim();
    const expectedPrice = Number(normalizedPrice);

    expect(normalizedPrice).not.toBe('');
    expect(Number.isFinite(expectedPrice)).toBe(true);

    // Open the product
    await sortPage.productNames.first().click();

    // Verify the product details
    await expect(page).toHaveURL(/\/product\//);
    await expect(detailsPage.productName).toHaveText(expectedName);

    // Compare prices as numbers
    await expect.poll(() => detailsPage.getPrice()).toBe(expectedPrice);
});