// import statements
import { test, expect } from 'playwright/test';
import testdata from '../../test-data/qa/testdata.json'

type SearchTestData = {
    playwright: {
        search_text: string,
        url_redirect: string
    },
    cypress: {
        search_text: string,
        url_redirect: string
    },
    api: {
        search_text: string,
        url_redirect: string
    }
}
const dataProvider = testdata as SearchTestData
for (const data in dataProvider) {
    const dataSet = dataProvider[data as keyof SearchTestData]

    test(`Data Driver Test -${data}`, async ({ page }) => {
        await test.step('Navigate to the URL', async () => {
            await page.goto(`${process.env.YOUTUBE_URL}`);
            await expect(page).toHaveTitle('YouTube');
        })
        await test.step('enter video link', async () => {
            await page.getByRole('combobox', { name: 'Search' }).fill(dataSet.search_text);
            await page.getByRole('combobox', { name: 'Search' }).press('Enter');
            await page.getByRole('link', { name: dataSet.search_text }).first().click();
            await expect(page,"The redirect url does not match the actual url").toHaveURL(dataSet.url_redirect);
        })
    })
}



