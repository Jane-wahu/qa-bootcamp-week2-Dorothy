import { test, expect } from '@playwright/test';

test('GET - Returns 404 for cart id that does not exist', async({request}) => {

    const cartResponse = await request.get( `${process.env.TOOLSHOP_API_URL}/carts/1234567`);

    expect(cartResponse.status()).toBe(404);

    expect(await cartResponse.json()).toEqual({ message: "Requested item not found" })


});