import { test, expect } from '@playwright/test';
import { SortPage } from '../pages/SortPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test('Product details page shows the clicked product name and price', async ({ page }) => {

    const sortPage = new SortPage(page);
    const detailsPage = new ProductDetailsPage(page);

    await page.goto('https://practicesoftwaretesting.com/');

    // wait for the product list and its prices to load
    await expect(sortPage.productNames.first()).toBeVisible();
    await expect(sortPage.productPrices.first()).toBeVisible();

    // remember the name and price of the first product
    // the details page shows the price without the $ sign, so remove it here
    const expectedName = (await sortPage.productNames.first().innerText()).trim();
    const expectedPrice = (await sortPage.productPrices.first().innerText()).replace('$', '').trim();

    // open the product
    await sortPage.productNames.first().click();

    // check the details page
    await expect(page).toHaveURL(/\/product\//);
    await expect(detailsPage.productName).toHaveText(expectedName);
    await expect(detailsPage.productPrice).toHaveText(expectedPrice);
});