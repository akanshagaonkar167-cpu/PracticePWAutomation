import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://accounts.google.com/v3/signin/identifier?continue=https://mail.google.com/mail/u/0/&emr=1&followup=https://mail.google.com/mail/u/0/&osid=1&passive=1209600&service=mail&flowName=GlifWebSignIn&flowEntry=ServiceLogin&dsh=S2032763374:1796652924898513');
  await page.getByRole('textbox', { name: 'Email or phone' }).fill('akansha.gaonkar167@gmail.com');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('link', { name: 'Try again' }).click();
  await page.getByRole('heading', { name: 'AI-powered email for everyone' }).click();
  await page.getByText('Secure, smart and easy-to-use').click();
  await page.locator('section').filter({ hasText: 'AI-powered email for everyone' }).locator('summary').click();
});
