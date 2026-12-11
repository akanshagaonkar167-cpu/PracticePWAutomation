import { test, expect } from '@playwright/test';

test.beforeAll(async () => {
    console.log('Before All Test');
})

test.afterAll(async () => {
    console.log('After All Test');
})

test.beforeEach(async () => {
    console.log('Before Each Test');
})

test.afterEach(async () => {
    console.log('After Each Test');
})

test.describe('Smoke', () => {
    test('Locator Role', {tag:'@smoke'},async ({ page }) => {
        console.log('Locator Role Test');
        await test.step('Navigate to the URL', async () => {
            await page.goto('https://github.com/BakkappaN');
            //await page.goto('https://www.youtube.com/@testerstalk');
            await page.getByRole('button', { name: 'Products' }).click();
            await expect(page).toHaveTitle('111');
            //await page.getByLabel('Homepage',{exact:true}).click();
            //await page.locator("input[name='search_query']").first().fill('dilruba dilnasheen song');
            //await page.getByTitle('YouTube Home').first().click();
        })
    })
})
test.describe('Regression', () => {
    test('Locator Title', {tag:'@regression'}, async ({ page }) => {
        console.log('Locator Title Test');
        await test.step('Navigate to the URL', async () => {
            //await page.goto('https://github.com/BakkappaN');
            await page.goto('https://www.youtube.com/@testerstalk');
            //await page.getByRole('button', { name: 'Products' }).click();
            //await page.getByLabel('Homepage',{exact:true}).click();
            //await page.locator("input[name='search_query']").first().fill('dilruba dilnasheen song');
            await page.getByTitle('YouTube Home').first().click();
        })
    })
})