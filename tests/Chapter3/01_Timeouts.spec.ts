// import statements
import { test, expect } from 'playwright/test';

test('My YouTube Test', async ({ page }) => {
    test.setTimeout(40 * 1000);
    await test.step('Navigate to the URL', async () => {
        await page.goto('https://www.youtube.com/');
        await expect(page).toHaveTitle('YouTube');
    })
    await test.step('enter video link', async () => {
        await page.getByRole('combobox', { name: 'Search' }).fill('dilbar');
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');
        await page.getByRole('link', { name: 'dilbar1' }).first().click({timeout: 10000});
        await expect(page).toHaveURL('https://www.youtube.com/watch?v=JFcgOboQZ08&list=RDJFcgOboQZ08&start_radio=1',{timeout: 10000});
        //await page.waitForTimeout(7000);
    })
})

