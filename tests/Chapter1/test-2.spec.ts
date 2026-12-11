import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await test.step('Navigate to the URL',async()=>{
    await page.goto('https://github.com/');
    await page.getByRole('link', { name: 'Sign in' }).click();
  })
  await test.step('Enter UserName and Password',async()=>{
    await page.getByRole('textbox', { name: 'Username or email address' }).fill('test');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('test123');
  })

  await test.step('Click Sign in',async()=>{
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  })
  await test.step('Verify Error Message',async()=>{
    await expect(page.getByRole('alert')).toContainText('Incorrect username or password.');
  })
});