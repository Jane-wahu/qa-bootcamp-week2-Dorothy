
import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';

setDefaultTimeout(30000);

Before(async function () {
    console.log('Starting browser...');

    this.browser = await chromium.launch({
        headless: false,
        slowMo: 500
    });

    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();

    console.log('Browser page created:', !!this.page);
});

After(async function () {
    console.log('Closing browser...');

    await this.context?.close();
    await this.browser?.close();
});
