import { test, expect } from '../../src/fixtures/TestFixture';
test('Alerts Test',{tag:['@PlaywrightWithJenkins']}, async ({ page, browser }) => {
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');
    await expect(page.getByRole('heading', { name: 'JavaScript alerts, prompts and confirmations' })).toBeVisible();
    page.once('dialog', dialog => {
        dialog.accept();
        console.log(`Dialog message: ${dialog.message()} and type is ${dialog.type()}`);
    })
    await page.getByText("See an example alert", { exact: true }).click();
})

//Confirmation alert
test('Popup Test',{tag:['@PlaywrightWithJenkins']}, async ({ page, browser }) => {
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');
    await expect(page.getByRole('heading', { name: 'JavaScript alerts, prompts and confirmations' })).toBeVisible();

    page.once('dialog', dialog => {
        dialog.accept();
        console.log(`Dialog message: ${dialog.message()} and type is ${dialog.type()}`);
    })
    await page.getByText("See a sample confirm", { exact: true }).click();
})
//prompt alert
test('Prompt Test',{tag:['@PlaywrightWithJenkins']}, async ({ page, browser }) => {
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');
    await expect(page.getByRole('heading', { name: 'JavaScript alerts, prompts and confirmations' })).toBeVisible();
console.log('Executing prompt alert case');
    page.once('dialog', async(dialog) => {
        await dialog.accept("Hello World");
        console.log(`Dialog message: ${dialog.message()} and type is ${dialog.type()}`);
    })
    await expect(page.getByText("See a sample prompt", { exact: true })).not.toBeVisible();
})