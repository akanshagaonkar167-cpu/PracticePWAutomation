import {test,expect} from 'playwright/test';

test('Handling iframe, Drag and Drop',async({ page})=>{
    await test.step('Navigate to the URL',async()=>{
        await page.goto('https://jqueryui.com/droppable/');
        const frame=page.frameLocator("[class='demo-frame']");
        const dragElement=frame.locator("[id='draggable']");
        const dropElement=frame.locator("[id='droppable']");
        await expect(dragElement).toBeVisible();
        await expect(dropElement).toBeVisible();
        await dragElement.dragTo(dropElement);
    })
})