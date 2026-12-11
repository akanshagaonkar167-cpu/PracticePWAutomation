import { test, expect } from 'playwright/test';

test('Keyboard Actions', async ({ page }) => {
    await test.step('Navigate to the URL', async () => {
        await page.goto('https://www.youtube.com/');
        await page.locator('[name="search_query"]').first().click();
        await page.locator('[name="search_query"]').first().fill('Dilruba Dilnasheen song');
        await page.locator('[name="search_query"]').first().press('Enter');
        await page.keyboard.press('Meta+A');
        await page.keyboard.press('Delete');
        await page.locator('[name="search_query"]').first().fill('playwright tutorial');
     })
})