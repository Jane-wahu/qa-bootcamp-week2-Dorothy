import { expect, test } from '@playwright/test';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { SearchPage } from '../pages/SearchPage';

function priceInCents(priceText: string): number {
  return Math.round(
    Number(priceText.replace(/[^0-9.-]/g, '')) * 100,
  );
}

test('updates the cart total when Combination Pliers quantity changes', async ({ page }) => {
  await page.goto('/');

  const searchPage = new SearchPage(page);
  await searchPage.searchForProduct('Combination Pliers');

  const combinationPliersLink = page.getByRole('link', {
    name: /^Combination Pliers\b/,
  });

  await expect(combinationPliersLink).toHaveCount(1);
  await combinationPliersLink.click();

  const productDetailsPage = new ProductDetailsPage(page);

  await expect(productDetailsPage.productName)
    .toHaveText('Combination Pliers');

  // Reuse the Page Object price method
  const unitPriceCents = Math.round(
    (await productDetailsPage.getPrice()) * 100,
  );

  expect(unitPriceCents).toBeGreaterThan(0);

  // Check whether the required product is available
  const outOfStock = page.getByText('Out of stock', {
    exact: true,
  });

  test.skip(
    await outOfStock.isVisible(),
    'Test data unavailable: Combination Pliers is out of stock.',
  );

  // Verify the Add to cart button is enabled
  const addToCartButton = page.getByRole('button', {
    name: /add to cart/i,
  });

  await expect(addToCartButton).toBeEnabled();
  await addToCartButton.click();

  await expect(page.getByRole('alert')).toContainText(
    'Product added to shopping cart.',
  );

  const cartLink = page.getByRole('link', {
    name: /cart/i,
  });

  const navigationToggle = page.getByRole('button', {
    name: 'Toggle navigation',
  });

  if (await navigationToggle.isVisible() && !(await cartLink.isVisible())) {
    await navigationToggle.click();
  }

  await expect(cartLink).toBeVisible();
  await cartLink.click();
  await expect(page).toHaveURL(/\/checkout$/);

  const cartRow = page
    .getByRole('row')
    .filter({ hasText: 'Combination Pliers' });

  await expect(cartRow).toHaveCount(1);

  const quantityInput = cartRow.getByRole('spinbutton', {
    name: 'Quantity for Combination Pliers',
  });

  await expect(quantityInput).toHaveValue('1');

  // Use verified test attributes instead of column positions
  const unitPriceCell = cartRow.locator('[data-test="product-price"]');
  const lineTotalCell = cartRow.locator('[data-test="line-price"]');
  const cartTotalCell = page.locator('[data-test="cart-total"]');

  await expect(unitPriceCell).toBeVisible();
  await expect(lineTotalCell).toBeVisible();
  await expect(cartTotalCell).toBeVisible();

  // Verify the initial prices
  await expect
    .poll(async () => priceInCents(await unitPriceCell.innerText()))
    .toBe(unitPriceCents);

  await expect
    .poll(async () => priceInCents(await lineTotalCell.innerText()))
    .toBe(unitPriceCents);

  await expect
    .poll(async () => priceInCents(await cartTotalCell.innerText()))
    .toBe(unitPriceCents);

  // Change the quantity
  await quantityInput.fill('2');
  await quantityInput.press('Tab');

  await expect(quantityInput).toHaveValue('2');

  const expectedTotalCents = unitPriceCents * 2;

  // Verify the updated line total
  await expect
    .poll(async () => priceInCents(await lineTotalCell.innerText()))
    .toBe(expectedTotalCents);

  // Verify the updated overall cart total
  await expect
    .poll(async () => priceInCents(await cartTotalCell.innerText()))
    .toBe(expectedTotalCents);
});