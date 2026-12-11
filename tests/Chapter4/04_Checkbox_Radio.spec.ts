import {test,expect} from '@playwright/test'
test('Checkbox/Radio',async({page})=>{
    await page.goto(`${process.env.JQUERY_CHECKBOX_URL}`);
    const iframe= await page.frameLocator('.demo-frame');
    const radioCount=3;
    for(let i=1;i<=radioCount;i++){
        const radioElement=await iframe.locator(`[for='radio-${i}']`);
        await expect(radioElement).not.toBeChecked();
    }
    const randomElement= Math.floor(Math.random()*radioCount)+1;
    console.log(`The random element count selected: ${randomElement}`);
    const actionElement = await iframe.locator(`[for='radio-${randomElement}']`);
    actionElement.check();
    await expect(actionElement).toBeChecked();

})