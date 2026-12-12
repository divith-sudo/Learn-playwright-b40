import { test, expect } from '@playwright/test';

test('post123 text in buzz', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  await page.getByRole('link', { name: 'Buzz' }).click();
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/buzz/viewBuzz');
  await page.getByRole('textbox', { name: 'What\'s on your mind?' }).click();
  await page.getByRole('textbox', { name: 'What\'s on your mind?' }).fill('fjdnjngruj');
  await page.getByRole('textbox', { name: 'What\'s on your mind?' }).click();
  await page.getByRole('textbox', { name: 'What\'s on your mind?' }).fill('jbsejbherbfirbhhebfhjeb');
  await page.getByRole('button', { name: 'Post', exact: true }).click();
  await expect(page.locator('div').filter({ hasText: /^Buzz$/ })).toBeVisible();
});

