import { test, expect } from '@playwright/test'
import { parse } from 'csv-parse/sync'
import fs from 'fs'
import path from 'path'

type TestRecords = {
    search_text: string,
    url_redirect: string
}
const records = parse(fs.readFileSync(path.join(__dirname, '../../test-data/qa/testdata.csv')),
    {
        columns: true,
        skip_empty_lines: true
    }) as TestRecords[];
for (const record of records) {
    test(`Data Driven CSV Test - ${record.search_text}`, async ({ page }) => {
        if (record.search_text == 'Playwright by testers talk') {
            await page.setViewportSize({ width: 1440, height: 1080 })
        } else {
            await page.setViewportSize({ width: 1440, height: 393 })
        }
        await test.step('Navigate to the URL', async () => {
            await page.goto(`${process.env.YOUTUBE_URL}`);
            await expect(page).toHaveTitle('YouTube');
        })
        await test.step('Search video link', async () => {
            await page.getByRole('combobox', { name: 'Search' }).fill(record.search_text);
            await page.getByRole('combobox', { name: 'Search' }).press('Enter');
            await page.getByRole('link', { name: record.search_text }).first().click();
            await expect(page, "The redirect url does not match the actual url").toHaveURL(record.url_redirect);
        })
    })
}