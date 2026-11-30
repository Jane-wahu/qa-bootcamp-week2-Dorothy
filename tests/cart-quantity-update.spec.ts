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
  await expect(productDetailsPage.productName).toHaveText('Combination Pliers');
  await expect(productDetailsPage.productPrice).toBeVisible();
  const unitPriceCents = priceInCents(
    await productDetailsPage.productPrice.innerText(),
  );
  expect(unitPriceCents).toBeGreaterThan(0);

  await page.getByRole('button', { name: /add to cart/i }).click();
  await expect(page.getByRole('alert')).toContainText(
    'Product added to shopping cart.',
  );

  const cartLink = page.getByRole('link', { name: /cart/i });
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

  const cartCells = cartRow.getByRole('cell');
  await expect
    .poll(async () => priceInCents(await cartCells.nth(2).innerText()))
    .toBe(unitPriceCents);

  const cartTotalRow = page.getByRole('row').filter({ hasText: /^\s*Total\b/ });
  await expect(cartTotalRow).toHaveCount(1);
  const cartTotalCell = cartTotalRow.getByRole('cell').nth(3);
  await expect
    .poll(async () => priceInCents(await cartTotalCell.innerText()))
    .toBe(unitPriceCents);

  await quantityInput.fill('2');
  await quantityInput.press('Tab');
  await expect(quantityInput).toHaveValue('2');

  const expectedTotalCents = unitPriceCents * 2;
  const lineTotalCell = cartCells.nth(3);

  await expect
    .poll(async () => priceInCents(await lineTotalCell.innerText()))
    .toBe(expectedTotalCents);
  await expect
    .poll(async () => priceInCents(await cartTotalCell.innerText()))
    .toBe(expectedTotalCents);
});
