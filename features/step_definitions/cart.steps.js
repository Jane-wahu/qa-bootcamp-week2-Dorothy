
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

// load  Toolshop homepage
Given('I am on the Toolshop homepage', async function () {

    await this.page.goto('https://practicesoftwaretesting.com/');

    await this.page.waitForLoadState('networkidle');

});

// select the Pliers product
When('I select the Pliers product', async function () {

    const product = this.page
        .locator('[data-test="product-name"]')
        .filter({ hasText: /^\s*Pliers\s*$/ });

    // confirm that exactly one Pliers product is displayed.
    await expect(product).toHaveCount(1);

    // find the clickable product card.
    const productCard = product.locator(
        'xpath=ancestor::a[contains(@class, "card")]'
    );

    await expect(productCard).toHaveCount(1);

    // click the product card.
    await productCard.click();

    // confirm that we have opened the product details page.
    await expect(this.page).toHaveURL(/\/product\//);

    // verify that the correct product is displayed.
    const productName = this.page.locator(
        'app-detail [data-test="product-name"]'
    );

    await expect(productName).toHaveText('Pliers');

    // verify that the Add to Cart button is available.
    const addToCartButton = this.page.getByRole('button', {
        name: /add to cart/i
    });

    await expect(addToCartButton).toBeVisible();

});

// add Pliers to the cart
When('I add the product to the cart', async function () {

    const addToCartButton = this.page.locator(
        '[data-test="add-to-cart"]'
    );

    await expect(addToCartButton).toBeVisible();

    // listen for the add-to-cart API response before clicking.
    const responsePromise = this.page.waitForResponse(response =>
        response.url().includes('/carts/') &&
        response.request().method() === 'POST'
    );

    // click Add to Cart.
    await addToCartButton.click();

    // capture the API response.
    this.addToCartResponse = await responsePromise;

    // read the response body.
    this.addToCartResult = await this.addToCartResponse.json();

});

// verify that the product was added successfully
Then('the cart should contain Pliers', async function () {

    // verify that the API accepted the request.
    expect(this.addToCartResponse.status()).toBe(200);

    // verify the API success message.
    expect(this.addToCartResult.result).toBe(
        'item added or updated'
    );

});
