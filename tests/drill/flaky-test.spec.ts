
import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

test('Save message', async ({ page }) => {

    const fileUrl = pathToFileURL(
        path.join(__dirname, 'index.html')
    ).href;

    // open HTML file
    await page.goto(fileUrl);

    // click Save button
    await page.locator('#save').click();

    // confirm the success message
    await expect(page.locator('#status')).toHaveText('Saved');

});
