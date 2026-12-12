import { test, expect } from '@playwright/test';

import data from "../tests/login.json";

test('login with valid username and valid passward', async ({ page }) => {
    // launch the url
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // enter the username 
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill(data.username);
  // enter the password
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(data.password);
  // click the login button
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  // verify dashboard is visible
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

test('login with valid username and invalid password', async ({ page }) => {
    
    // launch the url
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  // enter username 
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill(data.username);
  await page.getByRole('textbox', { name: 'Password' }).click();

   // enter the  invalid password
  await page.getByRole('textbox', { name: 'Password' }).fill(data.wrongPassword);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Invalid credentials')).toBeVisible();
});

test('login with invalid username and valid password', async ({ page }) => {
    
    // launch the url
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  // enter username 
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill(data.wrongUsername);
  await page.getByRole('textbox', { name: 'Password' }).click();

   // enter the  valid password
  await page.getByRole('textbox', { name: 'Password' }).fill(data.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Invalid credentials')).toBeVisible();
});

test('login with invalid username and invalid password', async ({ page }) => {
    
    // launch the url
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  // enter username 
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill(data.wrongUsername);
  await page.getByRole('textbox', { name: 'Password' }).click();

   // enter the  invalid password
  await page.getByRole('textbox', { name: 'Password' }).fill(data.wrongPassword);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Invalid credentials')).toBeVisible();
});

