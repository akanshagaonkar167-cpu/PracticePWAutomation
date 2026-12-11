import { test, expect } from '@playwright/test';

test('DropDown Test', async ({ page }) => {
    await test.step('Navigate to FB URL', async () => {
        await page.goto('https://www.facebook.com/');
        await expect(page).toHaveTitle('Facebook – log in or sign up');
        await expect(page.getByText('Log in to Facebook')).toBeVisible();
        await page.getByText('Create new account').click();
        await expect(page).toHaveTitle('Sign up for Facebook');


    })

    await test.step('Select Date of Birth', async () => {
        await page.getByRole('combobox', { name: 'Select day' }).click();
        await page.getByRole('option', { name: '16', exact: true }).click();
        await page.getByLabel('Month').click();
        await expect(page.getByRole("option", { name: 'July', exact: true })).toBeVisible();
        await page.getByRole("option", { name: 'July', exact: true }).click();
        await page.getByLabel('Year').click();
        await page.getByRole("option", { name: '1988', exact: true }).click();
    })
})