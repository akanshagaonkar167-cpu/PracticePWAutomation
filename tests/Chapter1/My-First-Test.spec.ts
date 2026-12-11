// import statements
import { test, expect } from 'playwright/test';

test('My YouTube Test', async ({ page, browser }) => {
    await page.goto('https://www.youtube.com/');
    await expect(page).toHaveTitle('YouTube');
    await page.getByRole('combobox', { name: 'Search' }).fill('Playwright Tutorial for Beginners');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    //await page.getByRole('link', { name: 'Playwright Tutorial for Beginners' }).first().click()
    //await expect(page).toHaveScreenshot(video + '.png');

    const newPage = await browser.contexts()[0].newPage();
    await newPage.goto('https://www.youtube.com/');
    await newPage.getByRole('combobox', { name: 'Search' }).fill('Dilruba Dilnasheen');
    await newPage.getByRole('combobox', { name: 'Search' }).press('Enter');
})
