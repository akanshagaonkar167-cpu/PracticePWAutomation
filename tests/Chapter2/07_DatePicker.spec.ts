import { test, expect } from '@playwright/test';
test.describe('Smoke', () => {
    test('Date Picker', {tag:'@regression'}, async ({ page }) => {
        await test.step('Navigate to the URL', async () => {

            await page.goto('https://jqueryui.com/datepicker/');
            const iframe = page.frameLocator('[class="demo-frame"]');
            // Hardcoded
            await iframe.locator('input[id="datepicker"]').fill('07/16/1988');
            await page.waitForTimeout(2000);
            // Dynamic
            iframe.locator('input[id="datepicker"]').click();
            await iframe.locator('.ui-datepicker-today').click();
            await page.waitForTimeout(2000);

            // Previous Date
            iframe.locator('input[id="datepicker"]').click();
            await iframe.locator('.ui-datepicker-prev').click();
            await iframe.locator('a[data-date="5"]').click();
            await page.waitForTimeout(2000);

            // Future Date
            iframe.locator('input[id="datepicker"]').click();
            await iframe.locator('.ui-datepicker-next').click();
            await iframe.locator('.ui-datepicker-next').click();
            await iframe.locator('a[data-date="10"]').click();
            await page.waitForTimeout(2000);

        })
    })
})