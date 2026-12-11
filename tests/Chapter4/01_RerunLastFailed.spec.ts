// import statements
import { test, expect } from 'playwright/test';

test('Test 1', async ({ page }) => {
    await page.goto('https://www.youtube.com/');
    await expect(page).toHaveTitle('YouTube');
    await page.getByRole('combobox', { name: 'Search' }).fill('Playwright Tutorial for Beginners');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    await expect(page).toHaveTitle('Playwright Tutorial for Beginners - YouTube');
})


test('Test 2', async ({ page }) => {
    await page.goto('https://www.youtube.com/');
    await expect(page).toHaveTitle('YouTube');
    await page.getByRole('combobox', { name: 'Search' }).fill('Dilruba Dilnasheen');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    await expect(page).toHaveTitle('Dilruba Dilnasheen1 - YouTube');
})
