import {test,expect} from 'playwright/test';

test('Mouse Actions',async({ page})=>{
    await test.step('Navigate to the URL',async()=>{
        await page.goto('https://www.facebook.com/');
        // Left Mouse Click
        //await page.getByRole('textbox', { name: 'email' }).click({button:'left'});

        // Middle Mouse Click
        //await page.getByRole('textbox', { name: 'email' }).click({button:'middle'});

        // Right Mouse Click
        //await page.getByRole('textbox', { name: 'email' }).click({button:'right'});

        //Mouse Hover
        //await page.getByText('Forgotten password?').hover();

         //Double Click
        await page.getByText('Forgotten password?').dblclick();
    })
})