import {test,expect} from '@playwright/test';

test('Record Screenshot',async({ page})=>{
    await test.step('Navigate to the URL',async()=>{
        await page.goto('https://www.youtube.com/@testerstalk');
        await expect(page).toHaveTitle('Testers Talk - YouTube');
    })
    // await test.step('navigate to home page',async()=>{
    //     await page.getByRole('combobox', { name: 'Search' }).fill('dilruba dilnasheen song');
    //     await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    //     await page.getByRole('link', { name: 'Dilruba Dilnasheen Song -' }).first().click()
    //     await expect(page).toHaveTitle('Dilruba Dilnasheen Song - Rito Riba Ft. Siddhant K, Arjun, Zahabiya | dil ruba dil nashi song - YouTube');
    //     await expect(page.locator('#actions-inner')).toContainText('21K');
    //     await expect(page.getByLabel('thousand subscribers')).toContainText('9');
    // })

    await test.step('Take Screenshot of the locator',async()=>{
        await page.locator('.dynamicTextViewModelH1').screenshot({path:'./screenshots/S1.png'});
        await page.screenshot({path:'./screenshots/S2.png'});
        await page.screenshot({path:'./screenshots/S3.png',fullPage:true});
    })
})