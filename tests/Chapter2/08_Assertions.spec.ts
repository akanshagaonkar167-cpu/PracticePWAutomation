import { test, expect } from 'playwright/test';

test.describe('Smoke', () => {
    test('Assertions Actions', {tag:'@regression'}, async ({ page }) => {
        await test.step('Navigate to the URL', async () => {
            await page.goto('https://www.youtube.com/');
            await expect(page.locator('[name="search_query"]')).toBeVisible();
            await expect(page.locator('[name="search_query"]')).toBeEnabled();
            await page.locator('[name="search_query"]').first().click();
            await page.locator('[name="search_query"]').first().fill('Dilruba Dilnasheen song');
            await expect(page.locator('[name="search_query"]'), "Expected the field to be not empty").not.toBeEmpty();
        })
    })
})